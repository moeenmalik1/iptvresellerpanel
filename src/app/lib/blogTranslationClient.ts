"use client";

/**
 * Client-side helper for running a post's translation job and polling it to
 * completion. Shared by the post editor (single-post "Translate Missing
 * Languages" button) and the admin dashboard (bulk "Translate All Missing"
 * button) so both stay in sync with the same polling contract as
 * /api/admin/posts/[slug]/translate.
 */

export type TranslationResult = {
  locale: string;
  status: "published" | "skipped" | "failed";
  message?: string;
};

const TRANSLATE_POLL_INTERVAL_MS = 2500;
const TRANSLATE_POLL_TIMEOUT_MS = 280_000; // stay under the route's 300s maxDuration

/**
 * Starts a translation run and polls for completion instead of holding one
 * HTTP request open. A long post can take longer to translate than the CDN
 * edge's ~100s proxy timeout, which used to surface as an HTTP 524 even
 * though the server-side work finished and saved moments later.
 */
export async function runTranslationJob(
  displaySlug: string,
  locales: string[],
  force = false
): Promise<TranslationResult[]> {
  const startRes = await fetch(
    `/api/admin/posts/${encodeURIComponent(displaySlug)}/translate`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ locales, force }),
    }
  );
  const startData = await startRes.json();
  if (!startRes.ok) {
    throw new Error(startData.error || "Translation request failed");
  }

  const deadline = Date.now() + TRANSLATE_POLL_TIMEOUT_MS;
  while (Date.now() < deadline) {
    await new Promise((resolve) => setTimeout(resolve, TRANSLATE_POLL_INTERVAL_MS));
    const statusRes = await fetch(
      `/api/admin/posts/${encodeURIComponent(displaySlug)}/translate`
    );
    const statusData = await statusRes.json();
    if (!statusRes.ok) {
      throw new Error(statusData.error || "Could not check translation status");
    }
    if (statusData.done) {
      if (statusData.error) throw new Error(statusData.error);
      return Array.isArray(statusData.results) ? statusData.results : [];
    }
  }
  throw new Error("Translation is taking longer than expected; check back shortly.");
}
