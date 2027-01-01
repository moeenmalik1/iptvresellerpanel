import { isAdminRequest } from "@/app/lib/adminAuth";
import { slugify } from "@/app/lib/blogLocaleTools";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { listPosts, savePost, deletePost, slugExists, type BlogPost } from "@/app/lib/blogStore";

/**
 * One-time migration: give every existing translated (non-English) post its
 * own localized slug (built from its own translated focus keyword, same as
 * a brand-new translation now gets - see localizedSlug in
 * cloudflareBlogTranslate.ts), instead of the English article's slug it was
 * saved under before per-locale slugs existed. Safe to call more than once.
 *
 * "Already migrated" is judged by whether the post's slug still literally
 * matches a *current* English post's slug - not by its own sourceSlug field.
 * sourceSlug can go stale (e.g. the English source was later renamed by
 * hand after this translation was saved), and trusting a stale sourceSlug
 * wrongly skipped posts that still shared the English slug and were never
 * actually localized.
 *
 * Returns every rename made, so a 301 redirect can be added in
 * next.config.ts for each one that was live (status "published") - without
 * that, the already-indexed old URL would 404 instead of forwarding search
 * engines and visitors to the new one.
 */
export async function POST(req: NextRequest) {
  if (!(await isAdminRequest(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const all = await listPosts();
  const englishSlugs = new Set(all.filter((p) => p.locale === "en").map((p) => p.slug));
  const changes: { locale: string; oldSlug: string; newSlug: string; status: BlogPost["status"] }[] = [];

  for (const post of all) {
    if (post.locale === "en") continue;
    if (!englishSlugs.has(post.slug)) continue; // doesn't share a current English slug - already localized

    const englishSlug = post.slug; // still shared, so this IS the current English source's slug
    const base = slugify(post.focusKeyword) || slugify(post.title) || englishSlug;

    if (base === post.slug) {
      if (post.sourceSlug !== englishSlug) await savePost({ ...post, sourceSlug: englishSlug });
      continue;
    }

    let candidate = base;
    let n = 2;
    while (await slugExists(post.locale, candidate)) {
      candidate = `${base}-${n}`;
      n += 1;
    }

    const migrated: BlogPost = { ...post, slug: candidate, sourceSlug: englishSlug };
    await savePost(migrated);
    await deletePost(post.locale, post.slug);

    revalidatePath(`/${post.locale}/guides/${post.slug}`);
    revalidatePath(`/${post.locale}/guides/${candidate}`);
    revalidatePath(`/${post.locale}/guides`);

    changes.push({ locale: post.locale, oldSlug: post.slug, newSlug: candidate, status: post.status });
  }

  revalidatePath("/sitemap.xml");

  return NextResponse.json({ changed: changes.length, changes });
}
