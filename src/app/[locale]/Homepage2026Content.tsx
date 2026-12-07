"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";

const WHATSAPP_NUMBER = "447463012833";
const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

// Numeric values driving the calculator -- kept locale-independent;
// only the display labels below are translated.
const PRICE_NUMBERS = [
  { credits: 120, cost: 120 },
  { credits: 200, cost: 180 },
  { credits: 500, cost: 350 },
];

type RegionKey = "uk" | "us" | "au" | "eu" | "other";

type Panel = { icon: string; title: string; desc: string; tag: string };
type FlowStep = { title: string; body: string };
type PricingTier = {
  tier: string;
  credits: string;
  cost: string;
  desc: string;
  features: string[];
  cta: string;
  popular?: string;
};
type Faq = { q: string; a: string };
type RelatedLink = { href: string; eyebrow: string; title: string; desc: string };
type RegionTab = { key: RegionKey; label: string };
type RegionContent = Record<RegionKey, { title: string; body: string }>;
type Metric = { value: string; label: string };

function formatUSD(value: number) {
  return `$${value.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

export default function Homepage2026Content() {
  const locale = useLocale();
  const t = useTranslations("homepage2026");

  const [packIndex, setPackIndex] = useState(1);
  const [retail, setRetail] = useState(15);
  const [activeRegion, setActiveRegion] = useState<RegionKey>("uk");

  const panels = t.raw("panels") as Panel[];
  const flowSteps = t.raw("flowSteps") as FlowStep[];
  const guideSteps = t.raw("guideSteps") as FlowStep[];
  const metrics = t.raw("metrics") as Metric[];
  const comparisonHeaders = t.raw("comparisonHeaders") as string[];
  const comparisonRows = t.raw("comparisonRows") as string[][];
  const pricing = t.raw("pricing") as PricingTier[];
  const checklist = t.raw("checklist") as string[];
  const faqs = t.raw("faqs") as Faq[];
  const relatedLinks = t.raw("relatedLinks") as RelatedLink[];
  const regionTabs = t.raw("regionTabs") as RegionTab[];
  const regionContent = t.raw("regionContent") as RegionContent;
  const heroMicro = t.raw("hero.micro") as string[];
  const dashStatLabels = t.raw("dashboard.statLabels") as string[];
  const dashTableHeaders = t.raw("dashboard.tableHeaders") as string[];
  const dashControls = t.raw("dashboard.controls") as string[];

  const pack = PRICE_NUMBERS[packIndex];
  const costPerCredit = pack.cost / pack.credits;
  const profitPerCustomer = Math.max(retail - costPerCredit, 0);
  const marginPct = retail > 0 ? Math.round((profitPerCustomer / retail) * 100) : 0;
  const monthlyRevenue = retail * pack.credits;

  const waText = encodeURIComponent(t("waText"));

  const withLocale = (path: string) => `/${locale}${path}`;

  return (
    <div className="ir26">
      <nav className="ir26-breadcrumb" aria-label="Breadcrumb">
        <Link href={`/${locale}`}>{t("home")}</Link>
        <span>/</span>
        <Link href={withLocale("/guides")}>{t("guidesCrumb")}</Link>
        <span>/</span>
        <span>{t("pageCrumb")}</span>
      </nav>

      <header className="ir26-hero">
        <div className="ir26-wrap ir26-hero-grid">
          <div>
            <span className="ir26-chip">
              <b>{t("hero.chipBold")}</b>
              {t("hero.chipRest")}
            </span>
            <h1>
              {t("hero.h1Prefix")}
              <span className="ir26-accent">{t("hero.h1Accent")}</span>
              {t("hero.h1Suffix")}
            </h1>
            <p className="ir26-hero-lead">{t("hero.lead")}</p>
            <p className="ir26-hero-alt">{t("hero.alt")}</p>
            <div className="ir26-hero-ctas">
              <a
                className="ir26-button ir26-primary"
                href={`${WHATSAPP_BASE}?text=${waText}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("hero.ctaPrimary")}
              </a>
              <Link href={withLocale("/contact")} className="ir26-button ir26-outline">
                {t("hero.ctaSecondary")}
              </Link>
            </div>
            <div className="ir26-hero-micro">
              {heroMicro.map((item) => (
                <span key={item}>{item}</span>
              ))}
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
                  {t("dashboard.title")} <span>{t("dashboard.sample")}</span>
                </div>
                <div className="ir26-dash-stats">
                  <div className="ir26-dash-stat">
                    <small>{dashStatLabels[0]}</small>
                    <strong>248</strong>
                  </div>
                  <div className="ir26-dash-stat">
                    <small>{dashStatLabels[1]}</small>
                    <strong>132</strong>
                  </div>
                  <div className="ir26-dash-stat">
                    <small>{dashStatLabels[2]}</small>
                    <strong>$1,860</strong>
                  </div>
                </div>
                <div className="ir26-dash-label">{t("dashboard.recentActivations")}</div>
                <div className="ir26-dash-table">
                  <div className="ir26-dash-tr ir26-head">
                    <span>{dashTableHeaders[0]}</span>
                    <span>{dashTableHeaders[1]}</span>
                    <span>{dashTableHeaders[2]}</span>
                    <span>{dashTableHeaders[3]}</span>
                  </div>
                  <div className="ir26-dash-tr">
                    <span>Customer A</span>
                    <span>12-month</span>
                    <span className="ir26-dash-ok">{t("dashboard.statusActive")}</span>
                    <span>344</span>
                  </div>
                  <div className="ir26-dash-tr">
                    <span>Customer B</span>
                    <span>6-month</span>
                    <span className="ir26-dash-ok">{t("dashboard.statusActive")}</span>
                    <span>128</span>
                  </div>
                  <div className="ir26-dash-tr">
                    <span>Customer C</span>
                    <span>3-month</span>
                    <span className="ir26-dash-ok">{t("dashboard.statusActive")}</span>
                    <span>51</span>
                  </div>
                </div>
                <div className="ir26-dash-controls">
                  <span>{dashControls[0]}</span>
                  <span>{dashControls[1]}</span>
                  <span>{dashControls[2]}</span>
                </div>
              </div>
            </div>
            <div className="ir26-dash-ribbon">
              {t("dashboard.ribbonTitle")}
              <small>{t("dashboard.ribbonSub")}</small>
            </div>
          </div>
        </div>
      </header>

      <div className="ir26-metric-strip">
        <div className="ir26-wrap ir26-metrics">
          {metrics.map((metric, i) => (
            <div className="ir26-metric" key={metric.label}>
              <span className="ir26-emoji">{["📦", "💬", "🌍", "✅"][i]}</span>
              <div>
                <b>{metric.value}</b>
                <span>{metric.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className="ir26-section">
        <div className="ir26-wrap ir26-split">
          <div className="ir26-prose">
            <span className="ir26-tiny">{t("overview.eyebrow")}</span>
            <h2>{t("overview.h2")}</h2>
            <p>{t("overview.p1")}</p>
            <p>{t("overview.p2")}</p>
            <div className="ir26-quote">{t("overview.quote")}</div>
          </div>
          <div className="ir26-flow-steps">
            {flowSteps.map((step, i) => (
              <div className="ir26-flow-step" key={step.title}>
                <span className="ir26-flow-number">{i + 1}</span>
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ir26-section ir26-soft" id="panels">
        <div className="ir26-wrap">
          <div className="ir26-section-head ir26-center">
            <span className="ir26-tiny">{t("panelsSection.eyebrow")}</span>
            <h2>{t("panelsSection.h2")}</h2>
            <p>{t("panelsSection.lead")}</p>
          </div>
          <div className="ir26-panel-grid">
            {panels.map((panel) => (
              <div className="ir26-panel-card" key={panel.title}>
                <div className="ir26-panel-icon">{panel.icon}</div>
                <h3>{panel.title}</h3>
                <p>{panel.desc}</p>
                <span className="ir26-tag">{panel.tag}</span>
              </div>
            ))}
          </div>
          <p className="ir26-inline-note">{t("panelsSection.note")}</p>
        </div>
      </section>

      <section className="ir26-section" id="credits">
        <div className="ir26-wrap">
          <div className="ir26-section-head">
            <span className="ir26-tiny">{t("creditsSection.eyebrow")}</span>
            <h2>{t("creditsSection.h2")}</h2>
            <p>{t("creditsSection.lead")}</p>
          </div>
          <div className="ir26-comparison">
            <table>
              <thead>
                <tr>
                  {comparisonHeaders.map((header) => (
                    <th key={header}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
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
            <span className="ir26-tiny">{t("pricingSection.eyebrow")}</span>
            <h2>{t("pricingSection.h2")}</h2>
            <p>{t("pricingSection.lead")}</p>
          </div>
          <div className="ir26-pricing-grid">
            {pricing.map((tier) => (
              <div
                className={`ir26-price-card${tier.popular ? " ir26-featured" : ""}`}
                key={tier.tier}
              >
                {tier.popular && <span className="ir26-popular">{tier.popular}</span>}
                <span className="ir26-tier">{tier.tier}</span>
                <h3>{tier.credits}</h3>
                <div className="ir26-cost">{tier.cost}</div>
                <p>{tier.desc}</p>
                <ul>
                  {tier.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a
                  className={`ir26-button ${tier.popular ? "ir26-primary" : "ir26-outline"}`}
                  href={`${WHATSAPP_BASE}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {tier.cta}
                </a>
              </div>
            ))}
          </div>

          <div className="ir26-calculator" style={{ marginTop: 32 }}>
            <div className="ir26-calc-fields">
              <div className="ir26-field">
                <label htmlFor="ir26-pack">{t("calculator.packLabel")}</label>
                <select
                  id="ir26-pack"
                  value={packIndex}
                  onChange={(e) => setPackIndex(Number(e.target.value))}
                >
                  {pricing.map((opt, i) => (
                    <option key={opt.tier} value={i}>
                      {opt.credits} — {opt.cost}
                    </option>
                  ))}
                </select>
              </div>
              <div className="ir26-field">
                <label htmlFor="ir26-retail">{t("calculator.retailLabel")}</label>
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
                <small>{t("calculator.costPerCredit")}</small>
                <strong>{formatUSD(Math.round(costPerCredit * 100) / 100)}</strong>
              </div>
              <div className="ir26-calc-metric">
                <small>{t("calculator.estMargin")}</small>
                <strong>{marginPct}%</strong>
              </div>
              <div className="ir26-calc-metric">
                <small>{t("calculator.estRevenue")}</small>
                <strong>{formatUSD(monthlyRevenue)}</strong>
              </div>
              <p className="ir26-calc-note">{t("calculator.note")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ir26-section" id="guide">
        <div className="ir26-wrap">
          <div className="ir26-section-head ir26-center">
            <span className="ir26-tiny">{t("guideSection.eyebrow")}</span>
            <h2>{t("guideSection.h2")}</h2>
          </div>
          <div className="ir26-guide-grid">
            {guideSteps.map((step) => (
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
            <span className="ir26-tiny">{t("checklistSection.eyebrow")}</span>
            <h2>{t("checklistSection.h2")}</h2>
          </div>
          <div className="ir26-checks">
            {checklist.map((item) => (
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
            <span className="ir26-tiny">{t("regionSection.eyebrow")}</span>
            <h2>{t("regionSection.h2")}</h2>
          </div>
          <div className="ir26-region-tabs" role="tablist">
            {regionTabs.map((tab) => (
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
            <h3>{regionContent[activeRegion].title}</h3>
            <p>{regionContent[activeRegion].body}</p>
          </div>
        </div>
      </section>

      <section className="ir26-section ir26-soft" id="faq">
        <div className="ir26-wrap">
          <div className="ir26-section-head ir26-center">
            <span className="ir26-tiny">{t("faqSection.eyebrow")}</span>
            <h2>{t("faqSection.h2")}</h2>
          </div>
          <div className="ir26-faq-list">
            {faqs.map((item) => (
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
            <span className="ir26-tiny">{t("ctaSection.eyebrow")}</span>
            <h2>{t("ctaSection.h2")}</h2>
            <p>{t("ctaSection.p")}</p>
          </div>
          <div className="ir26-cta-right">
            <a
              className="ir26-button ir26-orange-button"
              href={`${WHATSAPP_BASE}?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("ctaSection.whatsapp")}
            </a>
            <Link href={withLocale("/contact")} className="ir26-button ir26-outline">
              {t("ctaSection.contact")}
            </Link>
            <small>{t("ctaSection.note")}</small>
          </div>
        </div>
      </section>

      <section className="ir26-section ir26-related">
        <div className="ir26-wrap">
          <div className="ir26-section-head ir26-center">
            <span className="ir26-tiny">{t("relatedSection.eyebrow")}</span>
            <h2>{t("relatedSection.h2")}</h2>
          </div>
          <div className="ir26-related-grid">
            {relatedLinks.map((link) => (
              <Link href={withLocale(link.href)} key={link.href}>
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
