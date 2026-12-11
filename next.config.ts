import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const locales = "en|en-gb|en-au|es|fr|pt|sv|no";

const nextConfig: NextConfig = {
  reactCompiler: false,

  productionBrowserSourceMaps: false,

  trailingSlash: false,

  experimental: {
    optimizePackageImports: ["next-intl"],
  },

  compiler: {
    removeConsole: true,
  },

  async redirects() {
    const comparisonSlugs = [
      "strong-4k-vs-lion-ott",
      "crystal-vs-nexon",
      "best-iptv-reseller-panels-2026",
      "cheapest-iptv-reseller-panel",
    ];

    // Missing guides without an exact destination
    const guideSlugs = [
      "iptv-reseller-profit-guide",
      "iptv-reseller-vs-subscription",
    ];

    return [
      {
        source: `/:locale(${locales})/gtv-iptv-reseller-panel`,
        destination: "/:locale/gtv-reseller-panel-credits",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/nexon-iptv-reseller-panel`,
        destination: "/:locale/nexon-reseller-panel-credits",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/opplex-iptv-reseller-panel`,
        destination: "/:locale/opplex-reseller-panel-credits",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/strong-4k-iptv-reseller-panel`,
        destination: "/:locale/strong-4k-reseller-panel-credits",
        permanent: true,
      },

      {
        source: "/en/guides/iptv-suppliers-uk",
        destination: "/en/guides/trusted-iptv-suppliers-uk-2026",
        permanent: true,
      },
      {
        source: "/en-gb/guides/iptv-provider-uk",
        destination: "/en/guides/trusted-iptv-suppliers-uk-2026",
        permanent: true,
      },
      {
        source: "/en/guides/4k-ott-subscription",
        destination: "/en/guides/best-4k-ott-subscription-plans-2026",
        permanent: true,
      },

      // The reseller buying guide is published at its global English URL.
      {
        source: "/en-gb/guides/iptv-reseller-panel",
        destination: "/en/guides/iptv-reseller-panel",
        permanent: true,
      },

      // Magnum Golden OTT permanent SEO URL migration
      {
        source: `/:locale(${locales})/magnum-golden-ott-iptv-reseller-panel`,
        destination: "/:locale/magnum-golden-ott-reseller-panel-credits",
        permanent: true,
      },

      // 5G Live IPTV permanent SEO URL migration
      {
        source: `/:locale(${locales})/5g-live-iptv-reseller-panel`,
        destination: "/:locale/5g-live-iptv-reseller-panel-credits",
        permanent: true,
      },

      // GEO IPTV permanent URL migration (all 8 locales)
      {
        source: `/:locale(${locales})/geo-iptv-reseller-panel`,
        destination: "/:locale/geo-iptv-reseller-panel-credits",
        permanent: true,
      },

      // One global English Homepage for all countries and languages
      // (now the IPTV Reseller 2026 cornerstone page; see src/proxy.ts for the
      // matching middleware bypass that keeps this path un-redirected by next-intl)
      {
        source: "/",
        destination: "/iptv-reseller-2026-12-7",
        permanent: true,
      },
      {
        source: "/en",
        destination: "/iptv-reseller-2026-12-7",
        permanent: true,
      },


      // Redirect to existing relevant guide articles
      {
        source: `/:locale(${locales})/guides/how-to-start-iptv-reseller-business`,
        destination: "/:locale/guides/start-iptv-reseller-business",
        permanent: false,
      },
      {
        source: `/:locale(${locales})/guides/iptv-credit-system-explained`,
        destination: "/:locale/guides/credit-system-explained",
        permanent: false,
      },

      // Missing comparison pages
      ...comparisonSlugs.map((slug) => ({
        source: `/:locale(${locales})/comparisons/${slug}`,
        destination: "/:locale/comparisons",
        permanent: false,
      })),

      // Remaining missing guide pages
      ...guideSlugs.map((slug) => ({
        source: `/:locale(${locales})/guides/${slug}`,
        destination: "/:locale/guides",
        permanent: false,
      })),

      // Missing IPTV servers page
      {
        source: `/:locale(${locales})/servers`,
        destination: "/:locale",
        permanent: false,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
