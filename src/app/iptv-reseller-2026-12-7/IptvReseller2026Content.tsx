"use client";

import { useState } from "react";
import Link from "next/link";

const WHATSAPP_NUMBER = "447463012833";
const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

const PRICE_OPTIONS = [
  { label: "120 credits — $120", credits: 120, cost: 120 },
  { label: "200 credits — $180", credits: 200, cost: 180 },
  { label: "500 credits — $350", credits: 500, cost: 350 },
];

const REGION_CONTENT: Record<string, { title: string; body: string }> = {
  uk: {
    title: "For UK reseller businesses",
    body: "Check UK customer support hours, GBP payment handling, device compatibility and whether the supplier has rights to the content offered in the UK. Ask how VAT and consumer cancellation or refund requirements apply to your business. Avoid assuming a service approved elsewhere is automatically licensed for UK distribution.",
  },
  us: {
    title: "For US reseller businesses",
    body: "Verify rights to distribute content in the United States, payment and sales-tax responsibilities, customer support coverage and device compatibility. Confirm supplier response times across US time zones and put your own refund and renewal terms in writing.",
  },
  au: {
    title: "For Australian reseller businesses",
    body: "Check whether the service is authorized for Australian audiences, whether customers can get support during local hours, and how GST and consumer protections apply. Ask about compatible apps and supported devices before advertising a package.",
  },
  eu: {
    title: "For European reseller businesses",
    body: "Rights and consumer obligations vary by country. Check licensing territories, local language support, VAT handling, consumer rules, payment methods and data privacy requirements. Do not treat all EU countries as one licensing market.",
  },
  other: {
    title: "For international reseller businesses",
    body: "Start with the specific country where you will offer the service. Confirm distribution authorization, local consumer rules, payment access, support hours and device compatibility. A multi-country offering may need separate rights and policies by territory.",
  },
};

const REGION_TABS: { key: keyof typeof REGION_CONTENT; label: string }[] = [
  { key: "uk", label: "🇬🇧 UK" },
  { key: "us", label: "🇺🇸 USA" },
  { key: "au", label: "🇦🇺 Australia" },
  { key: "eu", label: "🇪🇺 Europe" },
  { key: "other", label: "🌐 International" },
];

const PANELS = [
  {
    icon: "📺",
    title: "Live TV Channel Panel",
    desc: "Manage live channel bouquets and lineups for customer accounts from a single dashboard.",
    tag: "Most common",
  },
  {
    icon: "🎬",
    title: "VOD & Series Panel",
    desc: "Organize on-demand movies and series libraries alongside live channel access.",
    tag: "Content library",
  },
  {
    icon: "👥",
    title: "Sub-Reseller Panel",
    desc: "Let trusted sub-resellers create and manage their own customer accounts under your umbrella.",
    tag: "Multi-tier",
  },
  {
    icon: "💳",
    title: "Credit & Billing Panel",
    desc: "Track credit balances, top-ups and customer activations in one ledger.",
    tag: "Finance",
  },
  {
    icon: "📱",
    title: "Device & App Panel",
    desc: "See which apps and devices customers use, and manage supported players.",
    tag: "Compatibility",
  },
  {
    icon: "🛠️",
    title: "Support & Ticketing Panel",
    desc: "Log customer issues and track resolution so renewals don't slip through the cracks.",
    tag: "Retention",
  },
];

const COMPARISON_ROWS = [
  ["Minimum order", "No fixed minimum", "Varies by supplier", "Often 50+ credits"],
  ["Typical unit cost", "$0.70–$1.00 / credit", "$0.90–$1.30 / credit", "$1.00–$1.60 / credit"],
  ["Support channel", "WhatsApp + panel tickets", "Varies", "Email only (slower)"],
  ["Reseller dashboard", "Included", "Sometimes extra", "Rarely included"],
  ["Sub-reseller tiers", "Supported", "Varies", "Rarely supported"],
];

const GUIDE_STEPS = [
  {
    title: "1. Decide your target market",
    body: "Pick the country or region you will serve first — UK, US, Australia or elsewhere — and check what content rights and consumer rules apply there before advertising anything.",
  },
  {
    title: "2. Choose a credit package",
    body: "Match the package size to your expected customer volume for the first 1–2 months rather than buying the largest bundle up front.",
  },
  {
    title: "3. Set up your panel and branding",
    body: "Configure your reseller dashboard, pricing tiers and any sub-reseller access before your first customer signs up.",
  },
  {
    title: "4. Put support and renewal terms in writing",
    body: "Decide your own refund window, renewal reminders and support hours up front so customers know what to expect.",
  },
];

const CHECKLIST_ITEMS = [
  "Confirm the supplier's distribution rights for your target country",
  "Test the panel's device and app compatibility before launch",
  "Write your own refund and renewal policy",
  "Set support response-time expectations for customers",
  "Track credit usage so you don't run out mid-renewal cycle",
  "Keep a record of every customer activation for your own accounting",
];

const FAQS = [
  {
    q: "What is the difference between an IPTV subscription and an IPTV reseller panel?",
    a: "A subscription is usually an end-user account for watching content. A reseller panel is a management dashboard used by a business to create, monitor and administer many customer subscriptions, subject to the provider's own permissions and terms.",
  },
  {
    q: "How much does an IPTV reseller panel cost?",
    a: "Costs depend on the supplier, the panel, the package size and which features are included. IPTV Reseller currently advertises sample bundles of 120 credits for $120, 200 credits for $180 and 500 credits for $350 on its contact page, with larger volumes typically lowering the per-credit cost.",
  },
  {
    q: "Are IPTV reselling services legal?",
    a: "IPTV technology itself has many legitimate uses. The legality of a specific offering depends on content licensing, distribution rights, your location and how the business is actually operated — this page does not constitute legal advice.",
  },
  {
    q: "How many customers can one credit package support?",
    a: "That depends on how many months of access each customer activation uses and how your supplier counts credits per activation — check the specific terms of your package before planning capacity.",
  },
  {
    q: "Can I run sub-resellers under my own account?",
    a: "Many panels support a sub-reseller tier so trusted partners can manage their own customers under your account — confirm this is enabled before promising it to a partner.",
  },
  {
    q: "What devices and apps are typically supported?",
    a: "Support varies by panel and supplier. Check compatibility with the specific apps and devices your target customers actually use before you advertise a package to them.",
  },
  {
    q: "How do renewals usually work?",
    a: "Renewal handling varies by supplier and panel — some offer automated reminders, others leave renewal tracking to the reseller. Decide and document your own renewal process regardless of what the panel provides.",
  },
  {
    q: "What support can I expect as a reseller?",
    a: "Support channels and response times vary between suppliers. WhatsApp and in-panel ticketing tend to be faster than email-only support for time-sensitive issues.",
  },
  {
    q: "How do I compare wholesale credit pricing between suppliers?",
    a: "Compare the effective cost per credit at the package size you actually plan to buy, not just the headline bundle price, and factor in support quality and dashboard features alongside price.",
  },
];

const RELATED_LINKS = [
  { href: "/en/contact", eyebrow: "Get Started", title: "Contact & Pricing", desc: "See current credit bundle pricing and reach out via WhatsApp." },
  { href: "/en/about", eyebrow: "Company", title: "About IPTV Reseller", desc: "Learn more about how the service is positioned for resellers." },
  { href: "/en/disclaimer", eyebrow: "Legal", title: "Disclaimer", desc: "Read the site's disclaimer before making business decisions." },
  { href: "/en/editorial-guidelines", eyebrow: "Editorial", title: "Editorial Guidelines", desc: "How content on this site is researched and reviewed." },
  { href: "/en/guides", eyebrow: "Guides", title: "More Reseller Guides", desc: "Browse other guides covering panels, credits and setup." },
  { href: "/en/sitemap", eyebrow: "Browse", title: "Full Sitemap", desc: "See every page available on the site." },
];

function formatUSD(value: number) {
  return `$${value.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

export default function IptvReseller2026Content() {
  const [packIndex, setPackIndex] = useState(1);
  const [retail, setRetail] = useState(15);
  const [activeRegion, setActiveRegion] = useState<keyof typeof REGION_CONTENT>("uk");

  const pack = PRICE_OPTIONS[packIndex];
  const costPerCredit = pack.cost / pack.credits;
  const profitPerCustomer = Math.max(retail - costPerCredit, 0);
  const marginPct = retail > 0 ? Math.round((profitPerCustomer / retail) * 100) : 0;
  const monthlyRevenue = retail * pack.credits;

  const waText = encodeURIComponent(
    "Hi! I'm interested in IPTV reseller credit packages — can you share current pricing?"
  );

  return (
    <div className="ir26">
      <nav className="ir26-breadcrumb" aria-label="Breadcrumb">
        <Link href="/en">Home</Link>
        <span>/</span>
        <Link href="/en/guides">Guides</Link>
        <span>/</span>
        <span>IPTV Reseller 2026</span>
      </nav>

      <header className="ir26-hero">
        <div className="ir26-wrap ir26-hero-grid">
          <div>
            <span className="ir26-chip"><b>2026 Guide</b> · Panels, Credits & Wholesale</span>
            <h1>
              The IPTV Reseller <span className="ir26-accent">Playbook</span> for 2026
            </h1>
            <p className="ir26-hero-lead">
              Compare IPTV reseller panels, wholesale credit packages, setup steps and real
              costs before you commit to a supplier. Built for new and growing resellers who
              want a clear, practical starting point.
            </p>
            <p className="ir26-hero-alt">
              This guide covers panel types, credit pricing, a margin calculator, a setup
              checklist and region-specific notes for the UK, US, Australia, Europe and beyond.
            </p>
            <div className="ir26-hero-ctas">
              <a
                className="ir26-button ir26-primary"
                href={`${WHATSAPP_BASE}?text=${waText}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
              <Link href="/en/contact" className="ir26-button ir26-outline">
                See Pricing
              </Link>
            </div>
            <div className="ir26-hero-micro">
              <span>No fixed minimum order</span>
              <span>Sub-reseller tiers supported</span>
              <span>WhatsApp support</span>
            </div>
          </div>

          <div className="ir26-dashboard">
            <div className="ir26-dash-window">
              <div className="ir26-dash-top">
                <span className="ir26-dot" />
                <span className="ir26-dot" />
                <span className="ir26-dot" />
                <span className="ir26-dash-url">panel.iptvreseller.live/dashboard</span>
              </div>
              <div className="ir26-dash-body">
                <div className="ir26-dash-title">
                  Reseller Dashboard <span>SAMPLE DATA</span>
                </div>
                <div className="ir26-dash-stats">
                  <div className="ir26-dash-stat">
                    <small>Active Customers</small>
                    <strong>248</strong>
                  </div>
                  <div className="ir26-dash-stat">
                    <small>Credits Left</small>
                    <strong>132</strong>
                  </div>
                  <div className="ir26-dash-stat">
                    <small>This Month</small>
                    <strong>$1,860</strong>
                  </div>
                </div>
                <div className="ir26-dash-label">Recent Activations</div>
                <div className="ir26-dash-table">
                  <div className="ir26-dash-tr ir26-head">
                    <span>Customer</span>
                    <span>Plan</span>
                    <span>Status</span>
                    <span>Days</span>
                  </div>
                  <div className="ir26-dash-tr">
                    <span>Customer A</span>
                    <span>12-month</span>
                    <span className="ir26-dash-ok">Active</span>
                    <span>344</span>
                  </div>
                  <div className="ir26-dash-tr">
                    <span>Customer B</span>
                    <span>6-month</span>
                    <span className="ir26-dash-ok">Active</span>
                    <span>128</span>
                  </div>
                  <div className="ir26-dash-tr">
                    <span>Customer C</span>
                    <span>3-month</span>
                    <span className="ir26-dash-ok">Active</span>
                    <span>51</span>
                  </div>
                </div>
                <div className="ir26-dash-controls">
                  <span>+ New Activation</span>
                  <span>Top Up Credits</span>
                  <span>Export Report</span>
                </div>
              </div>
            </div>
            <div className="ir26-dash-ribbon">
              Illustrative panel view
              <small>not real customer data</small>
            </div>
          </div>
        </div>
      </header>

      <div className="ir26-metric-strip">
        <div className="ir26-wrap ir26-metrics">
          <div className="ir26-metric">
            <span className="ir26-emoji">📦</span>
            <div>
              <b>120–500</b>
              <span>Credits per bundle</span>
            </div>
          </div>
          <div className="ir26-metric">
            <span className="ir26-emoji">💬</span>
            <div>
              <b>WhatsApp</b>
              <span>Primary support channel</span>
            </div>
          </div>
          <div className="ir26-metric">
            <span className="ir26-emoji">🌍</span>
            <div>
              <b>5 regions</b>
              <span>Covered in this guide</span>
            </div>
          </div>
          <div className="ir26-metric">
            <span className="ir26-emoji">✅</span>
            <div>
              <b>6 panels</b>
              <span>Types compared below</span>
            </div>
          </div>
        </div>
      </div>

      <section className="ir26-section">
        <div className="ir26-wrap ir26-split">
          <div className="ir26-prose">
            <span className="ir26-tiny">Overview</span>
            <h2>How IPTV reselling actually works</h2>
            <p>
              An IPTV reseller buys wholesale credits from a supplier and uses a reseller
              panel to activate and manage individual customer subscriptions. Instead of
              selling one account at a time, resellers work through a dashboard that tracks
              credit balances, customer status and renewals.
            </p>
            <p>
              The business model works best when a reseller treats it like any other service
              business: pick a market, understand the costs, document your policies, and keep
              customers informed about what they're buying and how support works.
            </p>
            <div className="ir26-quote">
              The reseller model shifts the management overhead onto you — which is the
              trade-off for better margins than buying single subscriptions at retail price.
            </div>
          </div>
          <div className="ir26-flow-steps">
            <div className="ir26-flow-step">
              <span className="ir26-flow-number">1</span>
              <div>
                <strong>Buy wholesale credits</strong>
                <p>Purchase a credit bundle from a supplier at a wholesale rate.</p>
              </div>
            </div>
            <div className="ir26-flow-step">
              <span className="ir26-flow-number">2</span>
              <div>
                <strong>Activate customer accounts</strong>
                <p>Use the panel to create and configure individual customer subscriptions.</p>
              </div>
            </div>
            <div className="ir26-flow-step">
              <span className="ir26-flow-number">3</span>
              <div>
                <strong>Manage renewals and support</strong>
                <p>Track expiry dates, handle renewals and respond to customer issues.</p>
              </div>
            </div>
            <div className="ir26-flow-step">
              <span className="ir26-flow-number">4</span>
              <div>
                <strong>Reinvest in more credits</strong>
                <p>Top up your credit balance as your customer base grows.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ir26-section ir26-soft" id="panels">
        <div className="ir26-wrap">
          <div className="ir26-section-head ir26-center">
            <span className="ir26-tiny">Panel types</span>
            <h2>Six reseller panel types to know</h2>
            <p>Most reseller dashboards combine several of these functions — here's what each one covers.</p>
          </div>
          <div className="ir26-panel-grid">
            {PANELS.map((panel) => (
              <div className="ir26-panel-card" key={panel.title}>
                <div className="ir26-panel-icon">{panel.icon}</div>
                <h3>{panel.title}</h3>
                <p>{panel.desc}</p>
                <span className="ir26-tag">{panel.tag}</span>
              </div>
            ))}
          </div>
          <p className="ir26-inline-note">
            Feature availability varies by supplier and panel version — confirm which of
            these a specific panel actually includes before you buy.
          </p>
        </div>
      </section>

      <section className="ir26-section" id="credits">
        <div className="ir26-wrap">
          <div className="ir26-section-head">
            <span className="ir26-tiny">Credits & wholesale</span>
            <h2>How wholesale credit pricing typically compares</h2>
            <p>
              General patterns across the market — actual pricing and terms vary by
              supplier, so confirm current numbers before buying.
            </p>
          </div>
          <div className="ir26-comparison">
            <table>
              <thead>
                <tr>
                  <th>Factor</th>
                  <th>Small suppliers</th>
                  <th>Mid-size suppliers</th>
                  <th>Large / slow suppliers</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td key={i}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="ir26-section ir26-soft" id="pricing">
        <div className="ir26-wrap">
          <div className="ir26-section-head ir26-center">
            <span className="ir26-tiny">Pricing</span>
            <h2>Sample wholesale credit bundles</h2>
            <p>Example bundles currently advertised on the contact page — confirm live pricing before ordering.</p>
          </div>
          <div className="ir26-pricing-grid">
            <div className="ir26-price-card">
              <span className="ir26-tier">Starter</span>
              <h3>120 Credits</h3>
              <div className="ir26-cost">$120</div>
              <p>A starting bundle for testing the market with a small customer base.</p>
              <ul>
                <li>~$1.00 per credit</li>
                <li>Reseller dashboard access</li>
                <li>WhatsApp support</li>
              </ul>
              <a className="ir26-button ir26-outline" href={`${WHATSAPP_BASE}?text=${waText}`} target="_blank" rel="noopener noreferrer">Ask About This Bundle</a>
            </div>
            <div className="ir26-price-card ir26-featured">
              <span className="ir26-popular">Most Popular</span>
              <span className="ir26-tier">Growth</span>
              <h3>200 Credits</h3>
              <div className="ir26-cost">$180</div>
              <p>A balanced bundle for resellers actively growing their customer base.</p>
              <ul>
                <li>$0.90 per credit</li>
                <li>Reseller dashboard access</li>
                <li>Sub-reseller tier available</li>
                <li>WhatsApp support</li>
              </ul>
              <a className="ir26-button ir26-primary" href={`${WHATSAPP_BASE}?text=${waText}`} target="_blank" rel="noopener noreferrer">Ask About This Bundle</a>
            </div>
            <div className="ir26-price-card">
              <span className="ir26-tier">Scale</span>
              <h3>500 Credits</h3>
              <div className="ir26-cost">$350</div>
              <p>A larger bundle for established resellers with higher monthly volume.</p>
              <ul>
                <li>$0.70 per credit</li>
                <li>Reseller dashboard access</li>
                <li>Sub-reseller tier available</li>
                <li>Priority WhatsApp support</li>
              </ul>
              <a className="ir26-button ir26-outline" href={`${WHATSAPP_BASE}?text=${waText}`} target="_blank" rel="noopener noreferrer">Ask About This Bundle</a>
            </div>
          </div>

          <div className="ir26-calculator" style={{ marginTop: 32 }}>
            <div className="ir26-calc-fields">
              <div className="ir26-field">
                <label htmlFor="ir26-pack">Credit bundle</label>
                <select
                  id="ir26-pack"
                  value={packIndex}
                  onChange={(e) => setPackIndex(Number(e.target.value))}
                >
                  {PRICE_OPTIONS.map((opt, i) => (
                    <option key={opt.label} value={i}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="ir26-field">
                <label htmlFor="ir26-retail">Your retail price per customer ($)</label>
                <input
                  id="ir26-retail"
                  type="number"
                  min={1}
                  step={0.5}
                  value={retail}
                  onChange={(e) => setRetail(Number(e.target.value) || 0)}
                />
              </div>
            </div>
            <div className="ir26-calc-result">
              <div className="ir26-calc-metric">
                <small>Cost per credit</small>
                <strong>{formatUSD(Math.round(costPerCredit * 100) / 100)}</strong>
              </div>
              <div className="ir26-calc-metric">
                <small>Est. profit margin</small>
                <strong>{marginPct}%</strong>
              </div>
              <div className="ir26-calc-metric">
                <small>Est. revenue at full bundle</small>
                <strong>{formatUSD(monthlyRevenue)}</strong>
              </div>
              <p className="ir26-calc-note">
                Illustrative only — actual margins depend on your supplier terms, churn,
                renewal rate and support costs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ir26-section" id="guide">
        <div className="ir26-wrap">
          <div className="ir26-section-head ir26-center">
            <span className="ir26-tiny">Setup guide</span>
            <h2>Four steps to get started</h2>
          </div>
          <div className="ir26-guide-grid">
            {GUIDE_STEPS.map((step) => (
              <div className="ir26-guide-card" key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ir26-section ir26-soft" id="checklist">
        <div className="ir26-wrap">
          <div className="ir26-section-head ir26-center">
            <span className="ir26-tiny">Checklist</span>
            <h2>Before you launch, confirm these six things</h2>
          </div>
          <div className="ir26-checks">
            {CHECKLIST_ITEMS.map((item) => (
              <div className="ir26-check-item" key={item}>
                <span>✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ir26-section" id="regions">
        <div className="ir26-wrap">
          <div className="ir26-section-head ir26-center">
            <span className="ir26-tiny">By region</span>
            <h2>Region-specific notes for resellers</h2>
          </div>
          <div className="ir26-region-tabs" role="tablist">
            {REGION_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeRegion === tab.key}
                className={`ir26-tab${activeRegion === tab.key ? " ir26-active" : ""}`}
                onClick={() => setActiveRegion(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="ir26-region-panel" role="tabpanel">
            <h3>{REGION_CONTENT[activeRegion].title}</h3>
            <p>{REGION_CONTENT[activeRegion].body}</p>
          </div>
        </div>
      </section>

      <section className="ir26-section ir26-soft" id="faq">
        <div className="ir26-wrap">
          <div className="ir26-section-head ir26-center">
            <span className="ir26-tiny">FAQ</span>
            <h2>Frequently asked questions</h2>
          </div>
          <div className="ir26-faq-list">
            {FAQS.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="ir26-cta-section">
        <div className="ir26-wrap ir26-cta-box">
          <div>
            <span className="ir26-tiny">Ready to start?</span>
            <h2>Get current credit pricing on WhatsApp</h2>
            <p>Message the team directly for up-to-date bundle pricing, panel access and setup help.</p>
          </div>
          <div className="ir26-cta-right">
            <a
              className="ir26-button ir26-orange-button"
              href={`${WHATSAPP_BASE}?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
            <Link href="/en/contact" className="ir26-button ir26-outline">
              View Contact Page
            </Link>
            <small>Typical response within the same business day</small>
          </div>
        </div>
      </section>

      <section className="ir26-section ir26-related">
        <div className="ir26-wrap">
          <div className="ir26-section-head ir26-center">
            <span className="ir26-tiny">Keep exploring</span>
            <h2>Related pages</h2>
          </div>
          <div className="ir26-related-grid">
            {RELATED_LINKS.map((link) => (
              <Link href={link.href} key={link.href}>
                <span>{link.eyebrow}</span>
                <strong>{link.title}</strong>
                <small>{link.desc}</small>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
