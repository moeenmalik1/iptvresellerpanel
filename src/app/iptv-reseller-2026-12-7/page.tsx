import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import IptvReseller2026Content from "./IptvReseller2026Content";
import { IR26_CSS } from "./ir26-styles";

const PAGE_URL = "https://www.iptvreseller.live/iptv-reseller-2026-12-7";
const PAGE_TITLE = "IPTV Reseller 2026: Panels, Credits & Wholesale Guide | IPTV Reseller";
const PAGE_DESCRIPTION =
  "Compare IPTV reseller panels, wholesale credits, setup steps and costs for 2026. A practical buying guide for new and growing resellers.";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "IPTV Reseller 2026: Panels, Credits & Wholesale Guide",
  description: PAGE_DESCRIPTION,
  url: PAGE_URL,
  mainEntityOfPage: PAGE_URL,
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
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the difference between an IPTV subscription and an IPTV reseller panel?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A subscription is usually an end-user account. A reseller panel is a management dashboard used by businesses to create and administer customer subscriptions, subject to the provider's permissions and terms.",
      },
    },
    {
      "@type": "Question",
      name: "How much does an IPTV reseller panel cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Costs depend on supplier, panel, package size and included features. IPTV Reseller currently advertises sample bundles of 120 credits for $120, 200 credits for $180 and 500 credits for $350 on its contact page.",
      },
    },
    {
      "@type": "Question",
      name: "Are IPTV reselling services legal?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "IPTV technology itself has legitimate uses. The legality of a specific offering depends on content licensing, distribution rights, location and how the business operates.",
      },
    },
  ],
};

export default function IptvReseller2026Page() {
  return (
    <>
      <title>{PAGE_TITLE}</title>
      <meta name="description" content={PAGE_DESCRIPTION} />
      <link rel="canonical" href={PAGE_URL} />
      <meta property="og:title" content="IPTV Reseller 2026 | Panels, Credits & Wholesale Guide" />
      <meta
        property="og:description"
        content="A practical guide to choosing IPTV reseller panels, comparing wholesale credit packages and managing customer subscriptions."
      />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={PAGE_URL} />

      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\x3c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\x3c") }}
      />

      {/* Scoped page styles (prefixed `ir26-` -- see ir26-styles.ts) */}
      <style dangerouslySetInnerHTML={{ __html: IR26_CSS }} />

      <Header />
      <IptvReseller2026Content />
      <Footer />
    </>
  );
}
