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

/**
 * Same convention the admin editor uses for the English slug (see
 * slugify() in admin/posts/[slug]/page.tsx), plus accent-stripping so a
 * translated title ("Guía completa de créditos") doesn't lose its letters
 * entirely - just their diacritics - on the way to a URL-safe slug.
 */
export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function publishedTranslationLocales(posts: Pick<BlogPost, "locale" | "status">[]): string[] {
  return posts.filter((p) => p.status === "published" && isBlogLocale(p.locale)).map((p) => p.locale);
}

export type RegionalEnglishLocale = "en-gb" | "en-au";

export function isRegionalEnglishLocale(value: string): value is RegionalEnglishLocale {
  return value === "en-gb" || value === "en-au";
}

/**
 * American -> British/Australian spelling and vocabulary. Australian English
 * follows British spelling conventions, so one list serves both locales.
 * Deliberately excludes noun/verb pairs that depend on usage (license/licence,
 * practice/practise), tech-context words that often keep US spelling even in
 * British copy (program, dialog, catalog), and anything involving currency
 * amounts — we never fabricate a GBP/AUD price from a USD one.
 */
const REGIONAL_WORD_PAIRS: ReadonlyArray<readonly [string, string]> = [
  // -ize/-ise
  ["organize", "organise"], ["organizes", "organises"], ["organized", "organised"], ["organizing", "organising"],
  ["organization", "organisation"], ["organizations", "organisations"],
  ["optimize", "optimise"], ["optimizes", "optimises"], ["optimized", "optimised"], ["optimizing", "optimising"],
  ["optimization", "optimisation"], ["optimizations", "optimisations"],
  ["customize", "customise"], ["customizes", "customises"], ["customized", "customised"], ["customizing", "customising"],
  ["customization", "customisation"],
  ["localize", "localise"], ["localized", "localised"], ["localizing", "localising"], ["localization", "localisation"],
  ["monetize", "monetise"], ["monetized", "monetised"], ["monetizing", "monetising"], ["monetization", "monetisation"],
  ["recognize", "recognise"], ["recognizes", "recognises"], ["recognized", "recognised"], ["recognizing", "recognising"],
  ["realize", "realise"], ["realizes", "realises"], ["realized", "realised"], ["realizing", "realising"],
  ["synchronize", "synchronise"], ["synchronized", "synchronised"], ["synchronizing", "synchronising"],
  ["synchronization", "synchronisation"],
  ["prioritize", "prioritise"], ["prioritized", "prioritised"], ["prioritizing", "prioritising"],
  ["finalize", "finalise"], ["finalized", "finalised"], ["finalizing", "finalising"],
  ["specialize", "specialise"], ["specialized", "specialised"], ["specializing", "specialising"],
  ["specialization", "specialisation"],
  ["categorize", "categorise"], ["categorized", "categorised"], ["categorizing", "categorising"],
  ["categorization", "categorisation"],
  ["maximize", "maximise"], ["maximized", "maximised"], ["maximizing", "maximising"],
  ["minimize", "minimise"], ["minimized", "minimised"], ["minimizing", "minimising"],
  ["utilize", "utilise"], ["utilizes", "utilises"], ["utilized", "utilised"], ["utilizing", "utilising"],
  ["utilization", "utilisation"],
  ["analyze", "analyse"], ["analyzes", "analyses"], ["analyzed", "analysed"], ["analyzing", "analysing"],
  ["analyzer", "analyser"], ["analyzers", "analysers"],
  // -or/-our
  ["color", "colour"], ["colors", "colours"], ["colored", "coloured"], ["coloring", "colouring"],
  ["favorite", "favourite"], ["favorites", "favourites"],
  ["flavor", "flavour"], ["flavors", "flavours"],
  ["honor", "honour"], ["honors", "honours"], ["honorable", "honourable"],
  ["labor", "labour"], ["labors", "labours"],
  ["neighbor", "neighbour"], ["neighbors", "neighbours"], ["neighborhood", "neighbourhood"],
  ["behavior", "behaviour"], ["behaviors", "behaviours"],
  ["rumor", "rumour"], ["rumors", "rumours"],
  ["endeavor", "endeavour"], ["endeavors", "endeavours"], ["endeavoring", "endeavouring"],
  // -er/-re
  ["center", "centre"], ["centers", "centres"], ["centered", "centred"], ["centering", "centring"],
  ["theater", "theatre"], ["theaters", "theatres"],
  ["liter", "litre"], ["liters", "litres"],
  ["fiber", "fibre"], ["fibers", "fibres"],
  ["meter", "metre"], ["meters", "metres"],
  // consonant doubling
  ["traveling", "travelling"], ["traveled", "travelled"], ["traveler", "traveller"], ["travelers", "travellers"],
  ["canceled", "cancelled"], ["canceling", "cancelling"],
  ["modeling", "modelling"], ["modeled", "modelled"],
  ["labeling", "labelling"], ["labeled", "labelled"],
  ["signaling", "signalling"], ["signaled", "signalled"],
  ["fueling", "fuelling"], ["fueled", "fuelled"],
  ["counseling", "counselling"], ["counselor", "counsellor"], ["counselors", "counsellors"],
  ["enroll", "enrol"], ["enrollment", "enrolment"], ["enrollments", "enrolments"],
  ["fulfill", "fulfil"], ["fulfills", "fulfils"], ["fulfillment", "fulfilment"],
  ["skillful", "skilful"], ["skillfully", "skilfully"],
  // misc spelling + vocabulary
  ["gray", "grey"], ["grays", "greys"], ["grayed", "greyed"],
  ["mold", "mould"], ["molding", "moulding"], ["molded", "moulded"],
  ["aging", "ageing"],
  ["math", "maths"],
  ["cell phone", "mobile phone"], ["cell phones", "mobile phones"],
  ["cellphone", "mobile phone"], ["cellphones", "mobile phones"],
  ["vacation", "holiday"], ["vacations", "holidays"],
] as const;

function matchCase(sample: string, replacement: string): string {
  if (sample === sample.toUpperCase() && sample !== sample.toLowerCase()) return replacement.toUpperCase();
  if (sample[0] === sample[0].toUpperCase()) return replacement[0].toUpperCase() + replacement.slice(1);
  return replacement;
}

/**
 * Splits Markdown into segments that are safe to run a plain-text
 * substitution over (prose, headings, link/image display text) and segments
 * that must be left byte-for-byte alone (fenced/inline code, link and image
 * destination URLs). Reused by regionalizeEnglish so a British/Australian
 * rewrite can never touch a code sample or a link target.
 */
function splitMarkdownProse(markdown: string): Array<{ safe: boolean; value: string }> {
  const fenceSplit = markdown.split(/(```[\s\S]*?```|~~~[\s\S]*?~~~)/g);
  const segments: Array<{ safe: boolean; value: string }> = [];
  fenceSplit.forEach((chunk, i) => {
    if (i % 2 === 1) {
      segments.push({ safe: false, value: chunk }); // fenced code block
      return;
    }
    // Within prose, protect inline code spans and link/image destinations.
    const inlineSplit = chunk.split(/(`[^`\n]+`|!?\[[^\]]*\]\([^)]+\))/g);
    inlineSplit.forEach((part, j) => {
      if (j % 2 === 1) {
        if (part.startsWith("`")) {
          segments.push({ safe: false, value: part }); // inline code
        } else {
          // Markdown link/image: keep the destination untouched, but the
          // visible link text is prose and should still be regionalized.
          const m = /^(!?\[)([^\]]*)(\]\()([^)]+)(\))$/.exec(part);
          if (m) {
            segments.push({ safe: true, value: m[1] });
            segments.push({ safe: true, value: m[2] });
            segments.push({ safe: false, value: m[3] });
            segments.push({ safe: false, value: m[4] });
            segments.push({ safe: false, value: m[5] });
          } else {
            segments.push({ safe: false, value: part });
          }
        }
      } else if (part) {
        segments.push({ safe: true, value: part });
      }
    });
  });
  return segments;
}

function regionalizeProse(text: string): string {
  let result = text;
  for (const [american, british] of REGIONAL_WORD_PAIRS) {
    const pattern = new RegExp(`\\b${american.replace(/\s+/g, "\\s+")}\\b`, "gi");
    result = result.replace(pattern, (match) => matchCase(match, british));
  }
  return result;
}

/**
 * Rewrites US English Markdown/plain text as British or Australian English
 * using a fixed spelling/vocabulary dictionary — no AI call, so it never
 * times out, never costs API credits, and never risks mangling Markdown
 * structure, links, or code. Safe to call on any field: plain strings pass
 * through the same logic with no fences/links to protect.
 */
export function regionalizeEnglish(markdown: string, _locale: RegionalEnglishLocale): string {
  return splitMarkdownProse(markdown)
    .map((segment) => (segment.safe ? regionalizeProse(segment.value) : segment.value))
    .join("");
}
