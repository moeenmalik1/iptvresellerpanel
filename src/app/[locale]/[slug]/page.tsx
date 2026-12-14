import { notFound } from "next/navigation";
import { getLocalizedPanel, ALL_PANELS } from "@/app/lib/panelData";
import PanelPageTemplate from "@/app/components/PanelPageTemplate";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { FOUR_K_OTT_METADATA } from "@/app/lib/fourKottSeoContent";
import { LION_DINO_METADATA } from "@/app/lib/lionDinoSeoMetadata";



export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;

  const seo =
    slug === "4k-ott-iptv-reseller-subscription"
      ? FOUR_K_OTT_METADATA[locale]
      : LION_DINO_METADATA[slug]?.[locale];

  if (!seo) return {};

  const domain = "https://www.iptvreseller.live";
  const canonical = `${domain}/${locale}/${slug}`;
  const locales = ["en", "en-gb", "en-au", "es", "fr", "sv", "pt", "no"];

  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical,
      languages: {
        ...Object.fromEntries(
          locales.map(l => [l, `${domain}/${l}/${slug}`])
        ),
        "x-default": `${domain}/en/${slug}`,
      },
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: canonical,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
    },
  };
}

// Pre-render all 22 dynamic panels across all 8 localized markets (176 unique static routes)
export async function generateStaticParams() {
  const locales = ["en", "en-gb", "en-au", "es", "fr", "sv", "pt", "no"];
  const params: { locale: string; slug: string }[] = [];

  for (const locale of locales) {
    for (const panel of ALL_PANELS) {
      params.push({
        locale,
        slug: panel.slug,
      });
    }
  }
  return params;
}

export default async function PanelPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  
  // Load panel data localized dynamically for the current country
  const panel = getLocalizedPanel(slug, locale);
  if (!panel) notFound();

  return <PanelPageTemplate panel={panel} />;
}
