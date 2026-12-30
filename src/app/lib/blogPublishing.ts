import { getTranslatedPost, savePost, type BlogPost } from "./blogStore";
import { BLOG_LOCALES, TRANSLATION_LOCALES } from "./blogLocaleTools";
import { translateBlogPost } from "./cloudflareBlogTranslate";
import { revalidatePath } from "next/cache";
import { blogSourceHash } from "./blogTranslationVersion";

export type PublishOutcome = { locale: string; status: "published" | "skipped" | "failed"; message?: string };

/**
 * Do not overwrite existing locale entries; they might be human-edited.
 * Publishing is best-effort with explicit results. Missing locales are NOT advertised
 * as published in hreflang or the sitemap.
 */
export async function publishTranslations(source: BlogPost, targetLocales: readonly string[] = TRANSLATION_LOCALES): Promise<PublishOutcome[]> {
  if (source.locale !== "en" || source.status !== "published") return [];
  // Small concurrency avoids a burst of requests on free tiers.
  const outcomes: PublishOutcome[] = [];
  const queue = [...targetLocales];
  const worker = async () => {
    while (queue.length) {
      const locale = queue.shift()!;
      try {
        if (!BLOG_LOCALES.some((l) => l === locale) || locale === "en") throw new Error("Invalid locale");
        const current = await getTranslatedPost(source.slug, locale);
        if (current) {
          if (current.status !== "published") {
            outcomes.push({
              locale,
              status: "failed",
              message: "Existing draft needs review and publication. No data overwritten.",
            });
          } else if (current.translationOrigin === "manual") {
            outcomes.push({
              locale,
              status: "skipped",
              message: "Manual translation preserved.",
            });
          } else if (current.translationOrigin === "ai") {
            const isFresh = current.translationSourceHash
              ? current.translationSourceHash === blogSourceHash(source)
              : current.translationSourceUpdatedAt === source.updatedAt;

            outcomes.push({
              locale,
              status: isFresh ? "skipped" : "failed",
              message: isFresh
                ? "AI translation matches English source."
                : "Outdated AI translation: review required; no overwrite.",
            });
          } else {
            outcomes.push({
              locale,
              status: "skipped",
              message: "Existing published translation preserved.",
            });
          }
          continue;
        }
        const translated = await translateBlogPost(source, locale);
        await savePost(translated);
        revalidatePath(`/${locale}/guides/${translated.slug}`);
        revalidatePath(`/${locale}/guides`);
        outcomes.push({ locale, status: "published" });
      } catch (error) {
        outcomes.push({ locale, status: "failed", message: error instanceof Error ? error.message : String(error) });
      }
    }
  };
    // Five workers lets all real-translation locales run in one wave instead of
    // several sequential waves, which otherwise pushes total wall time past the
    // CDN edge's ~100s proxy timeout (seen as an HTTP 524) for longer posts.
    await Promise.all([worker(), worker(), worker(), worker(), worker()]);
  revalidatePath("/sitemap.xml");
  return BLOG_LOCALES.filter((locale) => targetLocales.includes(locale)).map((locale) =>
    outcomes.find((o) => o.locale === locale) ?? { locale, status: "failed" as const, message: "No result" }
  );
}
