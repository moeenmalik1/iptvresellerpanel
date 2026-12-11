import type { BlogFaq, BlogPost } from "./blogStore";

export const BLOG_LOCALES = ["en", "en-gb", "en-au", "es", "fr", "pt", "sv", "no"] as const;
export type BlogLocale = (typeof BLOG_LOCALES)[number];
export const TRANSLATION_LOCALES = BLOG_LOCALES.filter((l) => l !== "en");

export function isBlogLocale(value: string): value is BlogLocale {
  return BLOG_LOCALES.some((l) => l === value);
}

/**
 * The main article owns its FAQs. Extract only an explicitly labelled FAQ section.
 * The original Markdown is kept as-is; it already renders the Q&As in-place.
 */
export function extractArticleFaqs(markdown: string): BlogFaq[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const faqs: BlogFaq[] = [];
  let inFaq = false;
  let question = "";
  let answer: string[] = [];
  let codeFence = false;
  const flush = () => {
    const q = question.replace(/\*\*/g, "").trim();
    const a = answer.join("\n").trim();
    if (q && a) faqs.push({ q, a });
    question = "";
    answer = [];
  };
  for (const line of lines) {
    const text = line.trim();
    if (/^(```|~~~)/.test(text)) { codeFence = !codeFence; if (inFaq) answer.push(line); continue; }
    if (codeFence) { if (inFaq) answer.push(line); continue; }
    const section = /^##\s+(.+?)\s*$/.exec(text);
    if (section) {
      if (inFaq) { flush(); break; }
      if (/\b(faqs?|frequently asked questions|preguntas frecuentes|questions fr[eé]quentes|perguntas frequentes|vanliga fr[aå]gor|ofte stilte sp[oø]rsm[aå]l)\b/i.test(section[1])) inFaq = true;
      continue;
    }
    if (!inFaq) continue;
    const heading = /^###\s+(.+?)\s*$/.exec(text);
    if (heading) { flush(); question = heading[1]; continue; }
    if (question) answer.push(line);
  }
  if (inFaq) flush();
  const seen = new Set<string>();
  return faqs.filter(({q}) => { const k=q.toLocaleLowerCase().replace(/[^\p{L}\p{N}]/gu, ""); if(seen.has(k)) return false; seen.add(k); return true; });
}

export function articleOwnsFaqs(content: string): boolean {
  return extractArticleFaqs(content).length > 0;
}

export function publishedTranslationLocales(posts: Pick<BlogPost, "locale" | "status">[]): string[] {
  return posts.filter((p) => p.status === "published" && isBlogLocale(p.locale)).map((p) => p.locale);
}
