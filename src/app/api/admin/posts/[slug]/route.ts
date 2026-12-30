import { isBlogLocale } from "@/app/lib/blogLocaleTools";
import { isAdminRequest } from "@/app/lib/adminAuth";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getPost, savePost, deletePost, type BlogPost } from "@/app/lib/blogStore";

export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
    if (!(await isAdminRequest(req))) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const { slug } = await params;
    const locale = req.nextUrl.searchParams.get("locale") || "en";

    if (!isBlogLocale(locale)) {
        return NextResponse.json(
            { error: "Unsupported blog locale." },
            { status: 400 }
        );
    }
    const post = await getPost(locale, slug);
    if (!post) {
          return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }
    return NextResponse.json({ post });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
    if (!(await isAdminRequest(req))) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const { slug } = await params;
    const body = await req.json();
    const locale = String(body.locale || "en");

    if (!isBlogLocale(locale)) {
        return NextResponse.json(
            { error: "Unsupported blog locale." },
            { status: 400 }
        );
    }

  const existing = await getPost(locale, slug);
    if (!existing) {
          return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }

  const now = new Date().toISOString();
    const post: BlogPost = {
          slug,
          locale,
          title: String(body.title || existing.title),
          excerpt: String(body.excerpt ?? existing.excerpt),
          content: String(body.content ?? existing.content),
          category: String(body.category || existing.category),
          readTime: String(body.readTime || existing.readTime),
          focusKeyword: String(body.focusKeyword ?? existing.focusKeyword),
          seoTitle: String(body.seoTitle || body.title || existing.seoTitle),
          seoDescription: String(body.seoDescription ?? existing.seoDescription),
          featuredImage: body.featuredImage ?? existing.featuredImage,
          status:
  body.status === "published" || body.status === "draft"
    ? body.status
    : existing.status,

createdAt: existing.createdAt,
updatedAt: now,

publishedAt:
  existing.publishedAt ??
  (
    existing.status !== "published" &&
    body.status === "published"
      ? now
      : null
  ),

faqs: Array.isArray(body.faqs) ? body.faqs : existing.faqs,
      translationOrigin: locale === "en" ? existing.translationOrigin : "manual",
      translationSourceUpdatedAt: existing.translationSourceUpdatedAt,
      translationSourceHash: existing.translationSourceHash,
      // Carry this forward untouched - the editor has no field for it, so
      // the only way it would ever be lost is by leaving it out of this
      // object (as this one used to), silently breaking the post's hreflang
      // and sitemap linkage back to its English source on the next manual edit.
      sourceSlug: existing.sourceSlug,
    };

  await savePost(post);
  revalidatePath(`/${locale}/guides/${slug}`);
  revalidatePath(`/${locale}/guides`);
  revalidatePath("/sitemap.xml");
    return NextResponse.json({ post });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
    if (!(await isAdminRequest(req))) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const { slug } = await params;
    const locale = req.nextUrl.searchParams.get("locale") || "en";

    if (!isBlogLocale(locale)) {
        return NextResponse.json(
            { error: "Unsupported blog locale." },
            { status: 400 }
        );
    }
    await deletePost(locale, slug);
  revalidatePath(`/${locale}/guides/${slug}`);
  revalidatePath(`/${locale}/guides`);
  revalidatePath("/sitemap.xml");
    return NextResponse.json({ ok: true });
}
