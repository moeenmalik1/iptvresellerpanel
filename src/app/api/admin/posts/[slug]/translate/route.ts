import { NextRequest, NextResponse } from "next/server";
import { getPost } from "@/app/lib/blogStore";
import { verifySessionToken, SESSION_COOKIE } from "@/app/lib/adminAuth";
import { TRANSLATION_LOCALES } from "@/app/lib/blogLocaleTools";
import { publishTranslations } from "@/app/lib/blogPublishing";

export const runtime = "nodejs";
export const maxDuration = 300;

/** Security: production use requires the same admin session protection as the
 * existing /api/admin/posts endpoints. Audit src/proxy.ts before deploying. */
export async function POST(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;

  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { slug } = await params;
  const source = await getPost("en", slug);
  if (!source || source.status !== "published") {
    return NextResponse.json({ error: "Published English source blog not found." }, { status: 404 });
  }
  let requestedLocales: string[] = [...TRANSLATION_LOCALES];
  try {
    const body = await req.json().catch(() => ({}));
    if (Array.isArray(body.locales)) requestedLocales = body.locales.filter((x: unknown): x is string => typeof x === "string" && TRANSLATION_LOCALES.includes(x as never));
  } catch { /* all locales by default */ }
  if (!requestedLocales.length) return NextResponse.json({ error: "No eligible locale specified." }, { status: 400 });
  const outcomes = await publishTranslations(source, requestedLocales);
  return NextResponse.json({ slug, results: outcomes, complete: outcomes.every((o) => o.status !== "failed") });
}
