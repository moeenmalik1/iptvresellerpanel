import { getTranslatedPost, savePost, type BlogPost } from "./blogStore";
import { BLOG_LOCALES, TRANSLATION_LOCALES } from "./blogLocaleTools";
import { translateBlogPost } from "./cloudflareBlogTranslate";
import { revalidatePath } from "next/cache";
import { blogSourceHash } from "./blogTranslationVersion";

export type PublishOutcome = { locale: string; status: "published" | "skipped" | "failed"; message?: string };

export type PublishTranslationsOptions = {
  /**
   * When true, an existing AI translation that is outdated relative to the
   * English source (source edited since it was translated) is re-translated
   * and overwritten instead of being reported as "failed". A manually-edited
   * translation (translationOrigin "manual") is never touched by this flag -
   * that protection is unconditional. The re-translated post keeps the
   * existing translation's own slug/sourceSlug rather than generating a new
   * one, so forcing a content refresh never changes that locale's live URL.
   */
  force?: boolean;
};

/**
 * Do not overwrite existing locale entries; they might be human-edited.
 * Publishing is best-effort with explicit results. Missing locales are NOT advertised
 * as published in hreflang or the sitemap.
 */
export async function publishTranslations(
  source: BlogPost,
  targetLocales: readonly string[] = TRANSLATION_LOCALES,
  options?: PublishTranslationsOptions
): Promise<PublishOutcome[]> {
  if (source.locale !== "en" || source.status !== "published") return [];
  const force = options?.force ?? false;
  // Small concurrency avoids a burst of requests on free tiers.
  const outcomes: PublishOutcome[] = [];
  const queue = [...targetLocales];
  const worker = async () => {
    while (queue.length) {
      const locale = queue.shift()!;
      try {
        if (!BLOG_LOCALES.some((l) => l === locale) || locale === "en") throw new Error("Invalid locale");
        const current = await getTranslatedPost(source.slug, locale);
        // Reuse the current translation's own slug/sourceSlug when
        // force-refreshing it below, so its live URL never drifts just
        // because the English source was edited and re-translated.
        let keepSlug: { slug: string; sourceSlug?: string } | null = null;
        if (current) {
          if (current.status !== "published") {
            outcomes.push({
              locale,
              status: "failed",
              message: "Existing draft needs review and publication. No data overwritten.",
            });
            continue;
          } else if (current.translationOrigin === "manual") {
            outcomes.push({
              locale,
              status: "skipped",
              message: "Manual translation preserved.",
            });
            continue;
          } else if (current.translationOrigin === "ai") {
            const isFresh = current.translationSourceHash
              ? current.translationSourceHash === blogSourceHash(source)
              : current.translationSourceUpdatedAt === source.updatedAt;

            if (isFresh) {
              outcomes.push({ locale, status: "skipped", message: "AI translation matches English source." });
              continue;
            }
            if (!force) {
              outcomes.push({
                locale,
                status: "failed",
                message: "Outdated AI translation: review required; no overwrite.",
              });
              continue;
            }
            // force + outdated AI translation: fall through and re-translate.
            keepSlug = { slug: current.slug, sourceSlug: current.sourceSlug };
          } else {
            outcomes.push({
              locale,
              status: "skipped",
              message: "Existing published translation preserved.",
            });
            continue;
          }
        }
        const translated = await translateBlogPost(source, locale);
        const toSave = keepSlug ? { ...translated, slug: keepSlug.slug, sourceSlug: keepSlug.sourceSlug } : translated;
        await savePost(toSave);
        revalidatePath(`/${locale}/guides/${toSave.slug}`);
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
