const ALL_LOCALES = ["en", "en-gb", "en-au", "es", "fr", "sv", "pt", "no"];
const DOMAIN = "https://www.iptvreseller.live";

export default function HreflangAlternates({
  path = "",
  locales = ALL_LOCALES,
  paths,
}: {
  path?: string;
  locales?: string[];
  /**
   * Per-locale path override. Needed wherever a page's slug is localized
   * (e.g. a translated blog post has its own slug per locale, not one
   * shared path) - any locale missing here falls back to `path`.
   */
  paths?: Record<string, string>;
}) {
  const defaultLocale = locales.includes("en") ? "en" : locales[0];
  const hrefFor = (l: string) => {
    const p = paths?.[l] ?? path;
    return `${DOMAIN}/${l}${p ? `/${p}` : ""}`;
  };

  return (
    <>
      {locales.map((l) => (
        <link
          key={`alt-${l}`}
          rel="alternate"
          hrefLang={l}
          href={hrefFor(l)}
        />
      ))}
      {defaultLocale && (
        <link rel="alternate" hrefLang="x-default" href={hrefFor(defaultLocale)} />
      )}
    </>
  );
}