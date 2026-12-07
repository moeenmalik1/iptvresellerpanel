import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import HreflangAlternates from "@/app/components/HreflangAlternates";
import Homepage2026Content from "./Homepage2026Content";
import { IR26_CSS } from "../iptv-reseller-2026-12-7/ir26-styles";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "homepage2026" });
  const c = await getTranslations({ locale, namespace: "common" });

  const WHATSAPP_URL = c("whatsappUrl");
  const pageTitle = t("meta.title");
  const pageDescription = t("meta.description");
  const faqs = t.raw("faqs") as { q: string; a: string }[];

  /* Dynamically Localized JSON-LD Structured Data */
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.iptvreseller.live/#organization",
    name: "IPTV Reseller",
    url: "https://www.iptvreseller.live",
    logo: "https://www.iptvreseller.live/logo.png",
    description: pageDescription,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+447463012833",
      email: "Iptvreseller77@gmail.com",
      contactType: "customer support",
      availableLanguage: ["English", "Spanish", "French", "Portuguese", "Swedish", "Norwegian"],
    },
    areaServed: [
      { "@type": "Country", name: c("regionName") },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "EU" },
    ],
    knowsAbout: [
      "IPTV Reseller Panel",
      "IPTV Reseller Business",
      "IPTV Credits",
      "White Label IPTV",
      "Xtream Codes Reseller",
      "M3U Reseller Panel",
      "IPTV Dashboard",
      "IPTV Wholesale Panel",
    ],
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.iptvreseller.live/#localbusiness",
    name: "IPTV Reseller",
    image: "https://www.iptvreseller.live/logo.png",
    url: "https://www.iptvreseller.live",
    telephone: "+447463012833",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "124 City Road",
      addressLocality: "London",
      postalCode: "EC1V 2NX",
      addressCountry: "GB",
    },
    parentOrganization: {
      "@id": "https://www.iptvreseller.live/#organization",
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.iptvreseller.live/#website",
    name: "IPTV Reseller",
    url: "https://www.iptvreseller.live",
    description: pageDescription,
    publisher: {
      "@id": "https://www.iptvreseller.live/#organization",
    },
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: pageTitle,
    description: pageDescription,
    url: `https://www.iptvreseller.live/${locale}`,
    mainEntityOfPage: `https://www.iptvreseller.live/${locale}`,
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    publisher: {
      "@type": "Organization",
      name: "IPTV Reseller",
      url: "https://www.iptvreseller.live/en",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <>
      {/* React 19 native metadata hoisting -- fully internationalized */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <link rel="canonical" href={`https://www.iptvreseller.live/${locale}`} />
      <HreflangAlternates />

      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://www.iptvreseller.live/og-image.png" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />

      {/* Localized Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Scoped page styles (prefixed `ir26-` -- shared with the cornerstone page) */}
      <style dangerouslySetInnerHTML={{ __html: IR26_CSS }} />

      {/* Sticky Header */}
      <Header />

      <main id="main-content">
        <Homepage2026Content />
      </main>

      {/* Footer */}
      <Footer />

      {/* WhatsApp Floating FAB Contact Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        id="whatsapp-fab"
        className="whatsapp-fab"
        aria-label="Chat on WhatsApp to start your IPTV reseller business"
        title="Start IPTV Reselling on WhatsApp -- IPTV Reseller"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>
    </>
  );
}
