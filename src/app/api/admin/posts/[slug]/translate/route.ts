import { NextRequest, NextResponse } from "next/server";
import { after } from "next/server";
import { getPost } from "@/app/lib/blogStore";
import { verifySessionToken, SESSION_COOKIE } from "@/app/lib/adminAuth";
import { TRANSLATION_LOCALES } from "@/app/lib/blogLocaleTools";
import { publishTranslations } from "@/app/lib/blogPublishing";
import {
  startTranslationJob,
  finishTranslationJob,
  failTranslationJob,
  getTranslationJob,
} from "@/app/lib/blogTranslationJobs";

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
  let force = false;
  try {
    const body = await req.json().catch(() => ({}));
    if (Array.isArray(body.locales)) requestedLocales = body.locales.filter((x: unknown): x is string => typeof x === "string" && TRANSLATION_LOCALES.includes(x as never));
    force = body.force === true;
  } catch { /* all locales by default */ }
  if (!requestedLocales.length) return NextResponse.json({ error: "No eligible locale specified." }, { status: 400 });

  await startTranslationJob(slug, requestedLocales);

  // Respond immediately so the client never has to hold one HTTP request
  // open past the CDN edge's ~100s proxy timeout (seen as an HTTP 524 even
  // though the translation itself went on to finish and save). The real
  // work continues after the response is sent, for up to maxDuration above,
  // and the client polls GET on this same route for progress/completion.
  after(async () => {
    try {
      const outcomes = await publishTranslations(source, requestedLocales, { force });
      await finishTranslationJob(slug, outcomes);
    } catch (error) {
      await failTranslationJob(slug, error instanceof Error ? error.message : String(error));
    }
  });

  return NextResponse.json({ slug, started: true });
}

/** Poll for the status of the translation job started by POST above. */
export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;

  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { slug } = await params;
  const job = await getTranslationJob(slug);
  if (!job) {
    return NextResponse.json({ error: "No translation job found for this post." }, { status: 404 });
  }
  return NextResponse.json({ slug, done: job.done, results: job.results, error: job.error });
}
