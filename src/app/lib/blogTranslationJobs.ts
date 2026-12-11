import { getClient } from "./blogStore";
import type { PublishOutcome } from "./blogPublishing";

/**
 * Tracks the status of a background translation run in Redis, keyed by
 * post slug, so the admin UI can poll for progress instead of holding one
 * HTTP request open for the whole run (see translate/route.ts).
 */
export type TranslationJob = {
  slug: string;
  locales: string[];
  startedAt: string;
  finishedAt?: string;
  done: boolean;
  results?: PublishOutcome[];
  error?: string;
};

function jobKey(slug: string): string {
  return `admin_translate_job:${slug}`;
}

// 15-minute expiry: a translation run should finish well inside the route's
// maxDuration (300s). The TTL only guards against a crashed/killed run
// leaving a stale "running" record behind forever.
const JOB_TTL_SECONDS = 900;

export async function startTranslationJob(slug: string, locales: string[]): Promise<void> {
  const client = await getClient();
  const job: TranslationJob = { slug, locales, startedAt: new Date().toISOString(), done: false };
  await client.set(jobKey(slug), JSON.stringify(job), { EX: JOB_TTL_SECONDS });
}

export async function finishTranslationJob(slug: string, results: PublishOutcome[]): Promise<void> {
  const client = await getClient();
  const raw = await client.get(jobKey(slug));
  const existing = raw ? (JSON.parse(raw) as TranslationJob) : null;
  const job: TranslationJob = {
    slug,
    locales: existing?.locales ?? results.map((r) => r.locale),
    startedAt: existing?.startedAt ?? new Date().toISOString(),
    finishedAt: new Date().toISOString(),
    done: true,
    results,
  };
  await client.set(jobKey(slug), JSON.stringify(job), { EX: JOB_TTL_SECONDS });
}

export async function failTranslationJob(slug: string, message: string): Promise<void> {
  const client = await getClient();
  const raw = await client.get(jobKey(slug));
  const existing = raw ? (JSON.parse(raw) as TranslationJob) : null;
  const job: TranslationJob = {
    slug,
    locales: existing?.locales ?? [],
    startedAt: existing?.startedAt ?? new Date().toISOString(),
    finishedAt: new Date().toISOString(),
    done: true,
    error: message,
  };
  await client.set(jobKey(slug), JSON.stringify(job), { EX: JOB_TTL_SECONDS });
}

export async function getTranslationJob(slug: string): Promise<TranslationJob | null> {
  const client = await getClient();
  const raw = await client.get(jobKey(slug));
  return raw ? (JSON.parse(raw) as TranslationJob) : null;
}
