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
        destination: "/:locale/5g-live-iptv-reseller-panel-uk",
        permanent: true,
      },

      // GEO IPTV permanent URL migration (all 8 locales)
      {
        source: `/:locale(${locales})/geo-iptv-reseller-panel`,
        destination: "/:locale/geo-iptv-reseller-dashboard",
        permanent: true,
      },

      // Slug restructure for SEO (20 panels)
      {
        source: `/:locale(${locales})/strong-4k-reseller-panel-credits`,
        destination: "/:locale/strong-4k-iptv-reseller-credits",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/strong-8k-iptv-reseller-panel`,
        destination: "/:locale/strong-8k-iptv-panel-reseller",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/4k-ott-iptv-reseller-panel`,
        destination: "/:locale/4k-ott-iptv-reseller-subscription",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/lion-ott-iptv-reseller-panel`,
        destination: "/:locale/lion-iptv-reseller-panel-uk",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/ultra-8k-ott-iptv-reseller-panel`,
        destination: "/:locale/cheap-ultra-8k-iptv-reseller-panel",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/dino-iptv-reseller-panel`,
        destination: "/:locale/buy-dino-iptv-credits",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/trex-ott-iptv-reseller-panel`,
        destination: "/:locale/best-trex-iptv-reseller-panel",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/mega-ott-iptv-reseller-panel`,
        destination: "/:locale/mega-uk-iptv-reseller",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/extra-ott-iptv-reseller-panel`,
        destination: "/:locale/extra-ott-iptv-credits-reseller",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/max-ott-iptv-reseller-panel`,
        destination: "/:locale/max-ott-iptv-reseller-dashboard",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/zen-4k-iptv-reseller-panel`,
        destination: "/:locale/zen-4k-iptv-panel-reseller",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/nexon-reseller-panel-credits`,
        destination: "/:locale/nexon-iptv-reseller-panel-uk",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/gtv-reseller-panel-credits`,
        destination: "/:locale/gtv-iptv-reseller-credits",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/crystal-ott-iptv-reseller-panel`,
        destination: "/:locale/crystal-uk-iptv-reseller",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/starshare-iptv-reseller-panel`,
        destination: "/:locale/cheap-starshare-iptv-reseller-panel",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/tiger-ott-iptv-reseller-panel`,
        destination: "/:locale/tiger-iptv-reseller-subscription",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/opplex-reseller-panel-credits`,
        destination: "/:locale/opplex-iptv-credits-reseller",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/geo-iptv-reseller-panel-credits`,
        destination: "/:locale/geo-iptv-reseller-dashboard",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/5g-live-iptv-reseller-panel-credits`,
        destination: "/:locale/5g-live-iptv-reseller-panel-uk",
        permanent: true,
      },
      {
        source: `/:locale(${locales})/magnum-golden-ott-reseller-panel-credits`,
        destination: "/:locale/buy-magnum-golden-iptv-credits",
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

      // Localized slugs for already-published translated posts (see
      // the migrate-translated-slugs endpoint): redirect each old,
      // already-indexed URL to its new per-locale slug.
      {
        source: "/en-au/guides/b1g-iptv-guide",
        destination: "/en-au/guides/b1g-iptv",
        permanent: true,
      },
      {
        source: "/en-au/guides/best-4k-ott-subscription-plans-2026",
        destination: "/en-au/guides/4k-ott-subscription",
        permanent: true,
      },
      {
        source: "/en-au/guides/gtv-reseller-panel-guide",
        destination: "/en-au/guides/gtv-reseller-panel",
        permanent: true,
      },
      {
        source: "/en-au/guides/iptv-reseller-guide-2026",
        destination: "/en-au/guides/iptv-reseller",
        permanent: true,
      },
      {
        source: "/en-au/guides/iptv-service-provider-complete-guide-to-choosing-reliable-streaming-in-2026",
        destination: "/en-au/guides/iptv-service-provider",
        permanent: true,
      },
      {
        source: "/en-au/guides/strong-4k-reseller-panel-guide",
        destination: "/en-au/guides/strong-4k-reseller-panel",
        permanent: true,
      },
      {
        source: "/en-au/guides/trusted-iptv-suppliers-uk-2026",
        destination: "/en-au/guides/iptv-suppliers-uk",
        permanent: true,
      },
      {
        source: "/en-gb/guides/b1g-iptv-guide",
        destination: "/en-gb/guides/b1g-iptv",
        permanent: true,
      },
      {
        source: "/en-gb/guides/best-4k-ott-subscription-plans-2026",
        destination: "/en-gb/guides/4k-ott-subscription",
        permanent: true,
      },
      {
        source: "/en-gb/guides/gtv-reseller-panel-guide",
        destination: "/en-gb/guides/gtv-reseller-panel",
        permanent: true,
      },
      {
        source: "/en-gb/guides/iptv-reseller-guide-2026",
        destination: "/en-gb/guides/iptv-reseller",
        permanent: true,
      },
      {
        source: "/en-gb/guides/iptv-service-provider-complete-guide-to-choosing-reliable-streaming-in-2026",
        destination: "/en-gb/guides/iptv-service-provider",
        permanent: true,
      },
      {
        source: "/en-gb/guides/strong-4k-reseller-panel-guide",
        destination: "/en-gb/guides/strong-4k-reseller-panel",
        permanent: true,
      },
      {
        source: "/en-gb/guides/trusted-iptv-suppliers-uk-2026",
        destination: "/en-gb/guides/iptv-suppliers-uk",
        permanent: true,
      },
      {
        source: "/es/guides/b1g-iptv-guide",
        destination: "/es/guides/b1g-iptv",
        permanent: true,
      },
      {
        source: "/es/guides/best-4k-ott-subscription-plans-2026",
        destination: "/es/guides/4k-en-suscripcion",
        permanent: true,
      },
      {
        source: "/es/guides/gtv-reseller-panel-guide",
        destination: "/es/guides/panel-de-revision-de-gtv",
        permanent: true,
      },
      {
        source: "/es/guides/iptv-provider-uk",
        destination: "/es/guides/proveedores-iptv-reino-unido",
        permanent: true,
      },
      {
        source: "/es/guides/iptv-reseller-guide-2026",
        destination: "/es/guides/reseller-de-iptv",
        permanent: true,
      },
      {
        source: "/es/guides/iptv-reseller-panel",
        destination: "/es/guides/panel-de-reseller-de-iptv",
        permanent: true,
      },
      {
        source: "/es/guides/iptv-service-provider-complete-guide-to-choosing-reliable-streaming-in-2026",
        destination: "/es/guides/proveedores-de-servicios-iptv",
        permanent: true,
      },
      {
        source: "/es/guides/iptv-service-provider",
        destination: "/es/guides/proveedores-de-servicios-iptv",
        permanent: true,
      },
      {
        source: "/es/guides/iptv-subscription",
        destination: "/es/guides/subscripcion-iptv",
        permanent: true,
      },
      {
        source: "/es/guides/iptv-subscription-uk",
        destination: "/es/guides/subscripciones-iptv-uk",
        permanent: true,
      },
      {
        source: "/es/guides/strong-4k-reseller-panel-guide",
        destination: "/es/guides/panel-de-revendedores-4k",
        permanent: true,
      },
      {
        source: "/es/guides/trusted-iptv-suppliers-uk-2026",
        destination: "/es/guides/proveedores-iptv-reino-unido-2",
        permanent: true,
      },
      {
        source: "/fr/guides/b1g-iptv-guide",
        destination: "/fr/guides/b1g-iptv",
        permanent: true,
      },
      {
        source: "/fr/guides/best-4k-ott-subscription-plans-2026",
        destination: "/fr/guides/4k-souscription",
        permanent: true,
      },
      {
        source: "/fr/guides/gtv-reseller-panel-guide",
        destination: "/fr/guides/panneau-de-revendeur-gtv",
        permanent: true,
      },
      {
        source: "/fr/guides/iptv-provider-uk",
        destination: "/fr/guides/fournisseur-iptv-uk",
        permanent: true,
      },
      {
        source: "/fr/guides/iptv-reseller-guide-2026",
        destination: "/fr/guides/recuperateur-iptv",
        permanent: true,
      },
      {
        source: "/fr/guides/iptv-reseller-panel",
        destination: "/fr/guides/panneau-de-revendeur-iptv",
        permanent: true,
      },
      {
        source: "/fr/guides/iptv-reseller-profit-margin",
        destination: "/fr/guides/marge-de-profit-des-revendeurs-iptv",
        permanent: true,
      },
      {
        source: "/fr/guides/iptv-service-provider-complete-guide-to-choosing-reliable-streaming-in-2026",
        destination: "/fr/guides/fournisseur-de-services-iptv",
        permanent: true,
      },
      {
        source: "/fr/guides/iptv-service-provider",
        destination: "/fr/guides/fournisseur-de-services-iptv",
        permanent: true,
      },
      {
        source: "/fr/guides/iptv-subscription",
        destination: "/fr/guides/abonnement-iptv",
        permanent: true,
      },
      {
        source: "/fr/guides/iptv-subscription-uk",
        destination: "/fr/guides/telechargement-iptv-uk",
        permanent: true,
      },
      {
        source: "/fr/guides/strong-4k-reseller-panel-guide",
        destination: "/fr/guides/panneau-de-revendeur-4k",
        permanent: true,
      },
      {
        source: "/fr/guides/trusted-iptv-suppliers-uk-2026",
        destination: "/fr/guides/fournisseur-iptv-uk-2",
        permanent: true,
      },
      {
        source: "/no/guides/b1g-iptv-guide",
        destination: "/no/guides/b1g-iptv",
        permanent: true,
      },
      {
        source: "/no/guides/best-4k-ott-subscription-plans-2026",
        destination: "/no/guides/4k-pa-abonnement",
        permanent: true,
      },
      {
        source: "/no/guides/gtv-reseller-panel-guide",
        destination: "/no/guides/gtv-reseller-panel",
        permanent: true,
      },
      {
        source: "/no/guides/iptv-provider-uk",
        destination: "/no/guides/iptv-leverandr-i-storbritannia",
        permanent: true,
      },
      {
        source: "/no/guides/iptv-reseller-guide-2026",
        destination: "/no/guides/iptv-reseller",
        permanent: true,
      },
      {
        source: "/no/guides/iptv-reseller-profit-margin",
        destination: "/no/guides/iptv-reseller-fortjeneste-margin",
        permanent: true,
      },
      {
        source: "/no/guides/iptv-service-provider-complete-guide-to-choosing-reliable-streaming-in-2026",
        destination: "/no/guides/iptv-tjenesteleverandr",
        permanent: true,
      },
      {
        source: "/no/guides/iptv-service-provider",
        destination: "/no/guides/iptv-tjenesteleverandr",
        permanent: true,
      },
      {
        source: "/no/guides/iptv-subscription",
        destination: "/no/guides/iptv-abonnement",
        permanent: true,
      },
      {
        source: "/no/guides/iptv-subscription-uk",
        destination: "/no/guides/iptv-abonnement-i-storbritannia",
        permanent: true,
      },
      {
        source: "/no/guides/strong-4k-reseller-panel-guide",
        destination: "/no/guides/kraftig-4k-reseller-panel",
        permanent: true,
      },
      {
        source: "/no/guides/trusted-iptv-suppliers-uk-2026",
        destination: "/no/guides/iptv-leverandrer-i-storbritannia",
        permanent: true,
      },
      {
        source: "/pt/guides/b1g-iptv-guide",
        destination: "/pt/guides/b1g-iptv",
        permanent: true,
      },
      {
        source: "/pt/guides/best-4k-ott-subscription-plans-2026",
        destination: "/pt/guides/4k-para-assinatura",
        permanent: true,
      },
      {
        source: "/pt/guides/gtv-reseller-panel-guide",
        destination: "/pt/guides/padrao-gtv-reseller",
        permanent: true,
      },
      {
        source: "/pt/guides/iptv-provider-uk",
        destination: "/pt/guides/provedor-iptv-reino-unido",
        permanent: true,
      },
      {
        source: "/pt/guides/iptv-reseller-guide-2026",
        destination: "/pt/guides/conexao-iptv",
        permanent: true,
      },
      {
        source: "/pt/guides/iptv-reseller-panel",
        destination: "/pt/guides/padrao-iptv-reseller",
        permanent: true,
      },
      {
        source: "/pt/guides/iptv-reseller-profit-margin",
        destination: "/pt/guides/margem-de-lucro-do-iptv",
        permanent: true,
      },
      {
        source: "/pt/guides/iptv-service-provider-complete-guide-to-choosing-reliable-streaming-in-2026",
        destination: "/pt/guides/provedor-de-servicos-iptv",
        permanent: true,
      },
      {
        source: "/pt/guides/iptv-service-provider",
        destination: "/pt/guides/provedor-de-servicos-iptv",
        permanent: true,
      },
      {
        source: "/pt/guides/iptv-subscription",
        destination: "/pt/guides/assinatura-iptv",
        permanent: true,
      },
      {
        source: "/pt/guides/iptv-subscription-uk",
        destination: "/pt/guides/assinatura-iptv-uk",
        permanent: true,
      },
      {
        source: "/pt/guides/strong-4k-reseller-panel-guide",
        destination: "/pt/guides/padrao-4k-reseller",
        permanent: true,
      },
      {
        source: "/pt/guides/trusted-iptv-suppliers-uk-2026",
        destination: "/pt/guides/fornecedores-iptv-reino-unido",
        permanent: true,
      },
      {
        source: "/sv/guides/b1g-iptv-guide",
        destination: "/sv/guides/b1g-iptv",
        permanent: true,
      },
      {
        source: "/sv/guides/best-4k-ott-subscription-plans-2026",
        destination: "/sv/guides/4k-abonnemang",
        permanent: true,
      },
      {
        source: "/sv/guides/gtv-reseller-panel-guide",
        destination: "/sv/guides/gtv-aterforsaljarpanel",
        permanent: true,
      },
      {
        source: "/sv/guides/iptv-provider-uk",
        destination: "/sv/guides/iptv-leverantor-uk",
        permanent: true,
      },
      {
        source: "/sv/guides/iptv-reseller-guide-2026",
        destination: "/sv/guides/iptv-aterforsaljare",
        permanent: true,
      },
      {
        source: "/sv/guides/iptv-reseller-panel",
        destination: "/sv/guides/iptv-aterforsaljarpanel",
        permanent: true,
      },
      {
        source: "/sv/guides/iptv-service-provider-complete-guide-to-choosing-reliable-streaming-in-2026",
        destination: "/sv/guides/iptv-tjansteleverantor",
        permanent: true,
      },
      {
        source: "/sv/guides/iptv-service-provider",
        destination: "/sv/guides/iptv-tjansteleverantor",
        permanent: true,
      },
      {
        source: "/sv/guides/iptv-subscription",
        destination: "/sv/guides/iptv-prenumeration",
        permanent: true,
      },
      {
        source: "/sv/guides/iptv-subscription-uk",
        destination: "/sv/guides/iptv-abonnemang-storbritannien",
        permanent: true,
      },
      {
        source: "/sv/guides/strong-4k-reseller-panel-guide",
        destination: "/sv/guides/stark-4k-reseller-panel",
        permanent: true,
      },
      {
        source: "/sv/guides/trusted-iptv-suppliers-uk-2026",
        destination: "/sv/guides/iptv-leverantorer-storbritannien",
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
