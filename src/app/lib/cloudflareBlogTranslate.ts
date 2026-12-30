import type { BlogPost } from "./blogStore";
import { slugExists } from "./blogStore";
import { blogSourceHash } from "./blogTranslationVersion";
import {
  extractArticleFaqs,
  isBlogLocale,
  isRegionalEnglishLocale,
  regionalizeEnglish,
  slugify,
  type BlogLocale,
} from "./blogLocaleTools";

const LABELS: Record<BlogLocale, string> = {
  en: "English", "en-gb": "British English", "en-au": "Australian English",
  es: "Spanish", fr: "French", pt: "Portuguese (Portugal)",
  sv: "Swedish", no: "Norwegian Bokmål",
};

const MODEL = "@cf/meta/llama-3.1-8b-instruct-fast";
const CF_TIMEOUT_MS = 55_000;

export class TranslationError extends Error {
  constructor(message: string, readonly retryable = false) { super(message); this.name = "TranslationError"; }
}

async function inferOnce(input: string, locale: BlogLocale): Promise<string> {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const token = process.env.CLOUDFLARE_API_TOKEN;

  if (!accountId || !token) {
    throw new TranslationError("Cloudflare credentials missing.");
  }

  // Regional English needs a separate localisation workflow.
  // Never pass unchanged English off as a completed translation.
  if (locale === "en-gb" || locale === "en-au") {
    throw new TranslationError(
      "Regional English localisation requires separate review."
    );
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CF_TIMEOUT_MS);

  try {
    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/ai/run/@cf/meta/m2m100-1.2b`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text: input,
          source_lang: "en",
          target_lang: locale
        }),
        signal: controller.signal,
        cache: "no-store"
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => null) as {
        errors?: Array<{ code?: number; message?: string }>
      } | null;

      const details = (errorData?.errors || [])
        .map(e => `${e.code ?? "unknown"}: ${e.message || "Unknown"}`)
        .join("; ")
        .slice(0, 250);

      throw new TranslationError(
        `Cloudflare translation HTTP ${response.status}: ${details}`,
        [408, 429, 500, 502, 503, 504].includes(response.status)
      );
    }

    const data = await response.json() as {
      success?: boolean;
      result?: { translated_text?: string };
    };

    const translated = data.result?.translated_text?.trim();

    if (!data.success || !translated) {
      throw new TranslationError("Translation model returned empty text.", true);
    }

    if (!input.includes("\n")) {
      if (
        translated.includes("\n") ||
        translated.length > Math.max(120, input.length * 3) ||
        translated.length < Math.max(1, input.length * 0.2)
      ) {
        throw new TranslationError(
          `Short-field validation failed (input=${input.length}, output=${translated.length}).`,
          true
        );
      }
    }

    return translated;
  } catch (error) {
    if (error instanceof TranslationError) throw error;
    throw new TranslationError(
      error instanceof Error ? error.message : "Translation failed.",
      true
    );
  } finally {
    clearTimeout(timer);
  }
}

// Retry temporary Cloudflare failures with a short incremental delay.
async function infer(input: string, locale: BlogLocale): Promise<string> {
  let lastError: unknown;

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await inferOnce(input, locale);
    } catch (error) {
      lastError = error;

      if (
        !(error instanceof TranslationError) ||
        !error.retryable ||
        attempt === 2
      ) {
        throw error;
      }

      await new Promise((resolve) =>
        setTimeout(resolve, 1000 * (attempt + 1))
      );
    }
  }

  throw lastError;
}

// Links are not translated: validate that all destinations survive before publishing.
function urls(text: string): string[] {
  return [...text.matchAll(/!?\[[^\]]*\]\((https?:\/\/[^\s)]+)(?:\s+"[^"]*")?\)/g)].map((m) => m[1]);
}
function validateMarkdown(source: string, translated: string): void {
  for (const url of urls(source)) {
    if (!translated.includes(url)) throw new TranslationError(`Translation modified or lost a Markdown link: ${url}`, true);
  }
  // Ensure fenced code blocks remain exactly unchanged.
  const codeBlocks = (value: string): string[] =>
    [...value.matchAll(/^(?:```|~~~)[^\n]*\n[\s\S]*?^(?:```|~~~)\s*$/gm)]
      .map((match) => match[0]);

  if (JSON.stringify(codeBlocks(source)) !== JSON.stringify(codeBlocks(translated))) {
    throw new TranslationError("Translation changed fenced code blocks.", true);
  }

  // Ensure Markdown image destinations remain unchanged.
  const imageUrls = (value: string): string[] =>
    [...value.matchAll(/!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)]
      .map((match) => match[1]);

  if (JSON.stringify(imageUrls(source)) !== JSON.stringify(imageUrls(translated))) {
    throw new TranslationError("Translation changed Markdown image URLs.", true);
  }

  const headingLevels = (value: string): number[] =>
    [...value.matchAll(/^(#{1,6})\s/gm)].map((match) => match[1].length);

  if (
    JSON.stringify(headingLevels(source)) !==
    JSON.stringify(headingLevels(translated))
  ) {
    throw new TranslationError(
      `Markdown heading mismatch (expected=${JSON.stringify(headingLevels(source))}, received=${JSON.stringify(headingLevels(translated))}).`,
      true
    );
  }
}


/**
 * Translation models are not reliable at preserving raw URLs embedded in prose.
 * Replace each Markdown link/image destination with a short opaque token before
 * calling the model, then restore the original URL afterwards. Link text stays
 * translatable while the destination URL is guaranteed to survive untouched.
 */
function protectMarkdownLinks(text: string): { safeText: string; restore: (translated: string) => string } {
  const urlByToken: string[] = [];
  const safeText = text.replace(
    /(!?\[[^\]]*\]\()(https?:\/\/[^\s)]+)((?:\s+"[^"]*")?\))/g,
    (_match, prefix, url, suffix) => {
      const token = `LINK${urlByToken.length}TOKEN`;
      urlByToken.push(url);
      return `${prefix}${token}${suffix}`;
    }
  );

  const restore = (translated: string): string => {
    let result = translated;
    urlByToken.forEach((url, index) => {
      const token = `LINK${index}TOKEN`;
      result = result.split(token).join(url);
    });
    return result;
  };

  return { safeText, restore };
}

/** Translate bounded paragraphs to limit output truncation on free-tier models. */
const MARKDOWN_LINK_DESTINATION = /!?\[[^\]]*\]\((?:https?:\/\/[^\s)]+)(?:\s+"[^"]*")?\)/g;

/**
 * Markdown link/image syntax is spliced back in untouched instead of being
 * translated, so the destination URL can never be lost or mangled by the
 * model. This is stronger than protectMarkdownLinks(), which relied on the
 * model faithfully echoing back an opaque placeholder token verbatim -
 * something it does not reliably do for longer real-world paragraphs.
 */
async function translateWithLinksPreserved(text: string, locale: BlogLocale): Promise<string> {
  const regex = new RegExp(MARKDOWN_LINK_DESTINATION.source, "g");
  const segments: Array<{ isLink: boolean; value: string }> = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text))) {
    if (match.index > lastIndex) {
      segments.push({ isLink: false, value: text.slice(lastIndex, match.index) });
    }
    segments.push({ isLink: true, value: match[0] });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    segments.push({ isLink: false, value: text.slice(lastIndex) });
  }

  const parts = await Promise.all(
    segments.map((segment) =>
      segment.isLink || segment.value.trim().length === 0
        ? segment.value
        : infer(segment.value, locale)
    )
  );
  return parts.join("");
}

async function translateMarkdown(content: string, locale: BlogLocale): Promise<string> {
  const lines = content.match(/[^\n]*\n|[^\n]+$/g) ?? [];
  const output: string[] = [];
  let body = "";
  let fenceChar = "";

  // Translate prose in bounded chunks, preserving surrounding whitespace.
  const flushBody = async () => {
    if (!body) return;
    const value = body;
    body = "";

    const blocks = value.split(/(\n[ \t]*\n)/);
    const chunks: string[] = [];
    let chunk = "";

    for (const block of blocks) {
      if (block.length > 5000) {
        throw new TranslationError("A very long Markdown block must be split before translation.");
      }
      if (chunk && chunk.length + block.length > 1200) {
        chunks.push(chunk);
        chunk = "";
      }
      chunk += block;
    }
    if (chunk) chunks.push(chunk);

    const translatedChunks = await Promise.all(
      chunks.map(async (section) => {
        if (!section.trim()) return section;

        const leading = section.match(/^\s*/)?.[0] ?? "";
        const trailing = section.match(/\s*$/)?.[0] ?? "";
        const core = section.slice(leading.length, section.length - trailing.length);

        if (!core) return section;

        const result = await translateWithLinksPreserved(core, locale);
        validateMarkdown(core, result);
        return leading + result + trailing;
      })
    );
    output.push(...translatedChunks);
  };

  for (const line of lines) {
    const fence = /^[ \t]*(`{3,}|~{3,})/.exec(line);

    if (fenceChar) {
      output.push(line);
      if (fence && fence[1][0] === fenceChar &&
          /^[ \t]*(`{3,}|~{3,})[ \t]*\r?\n?$/.test(line)) {
        fenceChar = "";
      }
      continue;
    }

    if (fence) {
      await flushBody();
      fenceChar = fence[1][0];
      output.push(line);
      continue;
    }

    const heading = /^(#{1,6})([ \t]+)([^\r\n]+)(\r?\n?)$/.exec(line);

    if (heading) {
      await flushBody();
      const translatedHeading = await translateWithLinksPreserved(heading[3], locale);
      validateMarkdown(heading[3], translatedHeading);
      output.push(
        heading[1] + heading[2] + translatedHeading + heading[4]
      );
    } else {
      body += line;
    }
  }

  await flushBody();
  const result = output.join("");
  validateMarkdown(content, result);
  return result;
}

/**
 * Slugify the translated focus keyword (the same source the admin editor's
 * own SEO checklist wants the slug to contain - see the kwSlug check in
 * admin/posts/[slug]/page.tsx) and make sure the result isn't already taken
 * by some *other* article in this locale. Falls back to the translated
 * title, then the English slug, if the keyword is empty or slugifies to
 * nothing.
 */
async function localizedSlug(translatedFocusKeyword: string, translatedTitle: string, locale: string, englishSlug: string): Promise<string> {
  const base = slugify(translatedFocusKeyword) || slugify(translatedTitle) || englishSlug;
  if (!(await slugExists(locale, base))) return base;
  let n = 2;
  while (await slugExists(locale, `${base}-${n}`)) n += 1;
  return `${base}-${n}`;
}

export async function translateBlogPost(source: BlogPost, locale: string): Promise<BlogPost> {
  if (!isBlogLocale(locale) || locale === "en") throw new TranslationError("Invalid target translation locale.");
  if (source.locale !== "en") throw new TranslationError("Automatic translations must originate from the English article.");

  // en-gb/en-au are still English: a machine-translation model has nothing to
  // translate and the Cloudflare m2m100 model does not even support them as
  // target codes. Rewrite British/Australian spelling and vocabulary with a
  // fixed dictionary instead (see regionalizeEnglish) - deterministic, free,
  // and incapable of mangling Markdown the way a translation model can.
  if (isRegionalEnglishLocale(locale)) {
    const title = regionalizeEnglish(source.title, locale);
    const excerpt = regionalizeEnglish(source.excerpt, locale);
    const seoTitle = regionalizeEnglish(source.seoTitle, locale);
    const seoDescription = regionalizeEnglish(source.seoDescription, locale);
    const focusKeyword = regionalizeEnglish(source.focusKeyword, locale);
    const content = regionalizeEnglish(source.content, locale);
    const inlineFaqs = extractArticleFaqs(content);
    const faqs = inlineFaqs.length
      ? inlineFaqs
      : (source.faqs || []).map(({ q, a }) => ({
          q: regionalizeEnglish(q, locale),
          a: regionalizeEnglish(a, locale),
        }));
    const image = source.featuredImage
      ? {
          ...source.featuredImage,
          alt: regionalizeEnglish(source.featuredImage.alt, locale),
          title: regionalizeEnglish(source.featuredImage.title, locale),
          caption: regionalizeEnglish(source.featuredImage.caption, locale),
          description: regionalizeEnglish(source.featuredImage.description, locale),
        }
      : null;
    const slug = await localizedSlug(focusKeyword, seoTitle || title, locale, source.slug);

    return {
      ...source, locale, slug, sourceSlug: source.slug, title, excerpt, seoTitle, seoDescription, focusKeyword, content,
      featuredImage: image, faqs, updatedAt: new Date().toISOString(),
      translationOrigin: "ai",
      translationSourceUpdatedAt: source.updatedAt,
      translationSourceHash: blogSourceHash(source),
      status: "published", publishedAt: source.publishedAt ?? new Date().toISOString(),
    };
  }

  const translateField = async (name: string, value: string) => {
    if (!value) return value;
    try {
      return await infer(value, locale);
    } catch (error) {
      throw new TranslationError(
        `${name}: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  };

  const [title, excerpt, seoTitle, seoDescription, focusKeyword, category, content] = await Promise.all([
    translateField("title", source.title),
    translateField("excerpt", source.excerpt),
    translateField("seoTitle", source.seoTitle),
    translateField("seoDescription", source.seoDescription),
    translateField("focusKeyword", source.focusKeyword),
    translateField("category", source.category),
    translateMarkdown(source.content, locale),
  ]);
  // Keep the Markdown FAQ section as the single source of truth.
  const inlineFaqs = extractArticleFaqs(content);
  const faqs = inlineFaqs.length ? inlineFaqs : await Promise.all((source.faqs || []).map(async ({q,a}) => ({
    q: await infer(q, locale), a: await infer(a, locale),
  })));
  const image = source.featuredImage ? {
    ...source.featuredImage,
    alt: source.featuredImage.alt ? await infer(source.featuredImage.alt, locale) : "",
    title: source.featuredImage.title ? await infer(source.featuredImage.title, locale) : "",
    caption: source.featuredImage.caption ? await infer(source.featuredImage.caption, locale) : "",
    description: source.featuredImage.description ? await infer(source.featuredImage.description, locale) : "",
  } : null;
  const slug = await localizedSlug(focusKeyword, seoTitle || title, locale, source.slug);

  return { ...source, locale, slug, sourceSlug: source.slug, title, excerpt, seoTitle, seoDescription, focusKeyword, category, content,
    featuredImage: image, faqs, updatedAt: new Date().toISOString(),
    translationOrigin: "ai",
    translationSourceUpdatedAt: source.updatedAt,
    translationSourceHash: blogSourceHash(source),
    // The route saves only after all translation fields are verified.
    status: "published", publishedAt: source.publishedAt ?? new Date().toISOString(),
  };
}
