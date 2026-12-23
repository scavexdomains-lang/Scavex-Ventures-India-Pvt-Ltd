// Page Renderers for Scavex Ventures 4-Level Service Catalog (01–26) & Corporate Capabilities (27–37)
// Strict Light UI | SEO-First Semantic Markup | Zero Hidden/Click-Gated Service Details
import { renderDomainDiagram, renderDomainGraph, renderDomainSpecMatrix } from "./final-diagrams.mjs";
import { DIVISION_KEYWORDS } from "./seo-keywords.mjs";

function renderDivisionTopicTags(div) {
  const topics = DIVISION_KEYWORDS[div.number] || [];
  if (!topics.length) return "";
  return `
      <aside class="topic-cluster-strip reveal" aria-label="Specialised focus areas">
        <span class="topic-cluster-label">Key Capabilities &amp; Regional Focus (Udumalpet · Coimbatore · Tamil Nadu · India)</span>
        <div class="topic-cluster-pills">
          ${topics.map((t) => `<span class="topic-cluster-pill">${esc(t)}</span>`).join("")}
        </div>
      </aside>`;
}

export function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const ICONS = {
  briefcase: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  compass: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  ship: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/></svg>`,
  film: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/></svg>`,
  sparkles: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>`,
  landmark: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`,
  scale: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m2 14 3-7 3 7a3 3 0 0 1-6 0z"/><path d="m16 14 3-7 3 7a3 3 0 0 1-6 0z"/></svg>`,
  chart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>`,
  globe: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  cpu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
  heart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  cog: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`,
  utensils: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
  layers: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  recycle: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12"/><path d="m14 16-3 3 3 3"/><path d="M8.293 13.596 7.196 9.5 3.1 10.598"/><path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"/><path d="m13.378 9.633 4.096 1.098 1.097-4.096"/></svg>`,
  building: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>`,
  printer: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
  medical: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6v12M6 12h12"/><rect x="3" y="3" width="18" height="18" rx="3"/></svg>`,
  leaf: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  users: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  shirt: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>`,
  blocks: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
  mountain: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>`,
};

const ARROW_UP_RIGHT = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`;

function getIcon(name) {
  return ICONS[name] || ICONS.briefcase;
}

export function renderPillHeading({ title, actionHref = "", icon = "briefcase" }) {
  const badgeInner = `${getIcon(icon)}${ARROW_UP_RIGHT}`;
  return `
  <div class="scavex-pill-header reveal">
    <div class="scavex-pill-left">
      <span class="scavex-pill-bar" aria-hidden="true"></span>
      <h2 class="scavex-pill-title">${esc(title)}</h2>
    </div>
    ${
      actionHref
        ? `<a href="${esc(actionHref)}" class="scavex-pill-badge" title="${esc(title)}" aria-label="${esc(title)}">${badgeInner}</a>`
        : `<div class="scavex-pill-badge" aria-hidden="true">${badgeInner}</div>`
    }
  </div>`;
}

const THEME_STYLES = {
  consulting: { pillBg: "#EEF6F1", pillBorder: "#CBE6D5", accent: "#008A3A", heroBg: "linear-gradient(135deg, #FFFFFF 0%, #F4FAF6 100%)", patternClass: "theme-grid-consulting" },
  maritime: { pillBg: "#EEF6FA", pillBorder: "#C5DFEE", accent: "#0A6C8F", heroBg: "linear-gradient(135deg, #FFFFFF 0%, #F2F9FC 100%)", patternClass: "theme-grid-maritime" },
  cinema: { pillBg: "#FAF4EE", pillBorder: "#EAD8C2", accent: "#9C5B1A", heroBg: "linear-gradient(135deg, #FFFFFF 0%, #FCF8F3 100%)", patternClass: "theme-grid-cinema" },
  spirituality: { pillBg: "#FAF6EB", pillBorder: "#E5D8AC", accent: "#8F6A08", heroBg: "linear-gradient(135deg, #FFFFFF 0%, #FCF9EF 100%)", patternClass: "theme-grid-spirituality" },
  political: { pillBg: "#F1F4F9", pillBorder: "#CED9EA", accent: "#1C4D7E", heroBg: "linear-gradient(135deg, #FFFFFF 0%, #F5F7FB 100%)", patternClass: "theme-grid-political" },
  industrial: { pillBg: "#F3F5F4", pillBorder: "#D2DBD6", accent: "#0D6832", heroBg: "linear-gradient(135deg, #FFFFFF 0%, #F6F8F7 100%)", patternClass: "theme-grid-industrial" },
  technology: { pillBg: "#ECF8F6", pillBorder: "#BBE5DE", accent: "#0B7B70", heroBg: "linear-gradient(135deg, #FFFFFF 0%, #F1FBF9 100%)", patternClass: "theme-grid-technology" },
  agriculture: { pillBg: "#EEF8EE", pillBorder: "#C3E4C5", accent: "#167A27", heroBg: "linear-gradient(135deg, #FFFFFF 0%, #F4FBF4 100%)", patternClass: "theme-grid-agriculture" },
  infrastructure: { pillBg: "#F4F5F2", pillBorder: "#D7DBD0", accent: "#426328", heroBg: "linear-gradient(135deg, #FFFFFF 0%, #F8F9F6 100%)", patternClass: "theme-grid-infrastructure" },
  environment: { pillBg: "#EDF8F2", pillBorder: "#BDE4CE", accent: "#078042", heroBg: "linear-gradient(135deg, #FFFFFF 0%, #F3FBF7 100%)", patternClass: "theme-grid-environment" },
  social: { pillBg: "#F2F7F0", pillBorder: "#CBE1C5", accent: "#1A6B35", heroBg: "linear-gradient(135deg, #FFFFFF 0%, #F6FAF5 100%)", patternClass: "theme-grid-social" },
  wellness: { pillBg: "#EEF7F4", pillBorder: "#C5E4DA", accent: "#0D7B5A", heroBg: "linear-gradient(135deg, #FFFFFF 0%, #F3FBF8 100%)", patternClass: "theme-grid-wellness" },
};

function getTheme(variant) {
  return THEME_STYLES[variant] || THEME_STYLES.consulting;
}

/* ============================================================================
   LEVEL 2 — DIVISION INDEX PAGE (/services/<div-slug>/index.html)
============================================================================ */
export function renderDivisionPage(div, allDivs) {
  const theme = getTheme(div.themeVariant);
  const idx = allDivs.findIndex((d) => d.slug === div.slug);
  const prevDiv = allDivs[(idx - 1 + allDivs.length) % allDivs.length];
  const nextDiv = allDivs[(idx + 1) % allDivs.length];

  return `
  <section class="lvl2-hero ${esc(theme.patternClass)}" style="background:${esc(theme.heroBg)};">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/index.html">Home</a>
        <span aria-hidden="true">›</span>
        <a href="/index.html#what-we-offer">26 Business Divisions</a>
        <span aria-hidden="true">›</span>
        <span aria-current="page">Division ${esc(div.number)} · ${esc(div.shortTitle)}</span>
      </nav>

      <div class="lvl2-hero-grid">
        <div class="lvl2-hero-copy">
          <div class="lvl-badges-row">
            <span class="lvl-badge" style="background:${esc(theme.pillBg)};border-color:${esc(theme.pillBorder)};color:${esc(theme.accent)};">
              ${getIcon(div.icon)} Division ${esc(div.number)} of 26
            </span>
            <span class="lvl-badge-neutral">${esc(div.groupLabel)}</span>
          </div>
          <div class="scavex-h1-box">
            <h1 class="lvl2-hero-title">${esc(div.title)}</h1>
          </div>
          <p class="lvl2-hero-concept" style="color:${esc(theme.accent)};">${esc(div.heroConcept)}</p>
          <p class="lvl2-hero-intro">${esc(div.intro)}</p>

          <div class="lvl-kpi-strip">
            <div class="lvl-kpi-box">
              <strong>${div.totalSubcategories}</strong>
              <span>Subcategories</span>
            </div>
            <div class="lvl-kpi-box">
              <strong>${div.totalItems}</strong>
              <span>Detailed Services</span>
            </div>
            <div class="lvl-kpi-box">
              <strong>100%</strong>
              <span>Dedicated SEO Pages</span>
            </div>
          </div>

          <div class="lvl-action-row">
            <a href="#division-subcategories" class="btn btn-primary">Explore ${div.totalSubcategories} Subcategories ↓</a>
            <a href="/contact.html?division=${esc(div.slug)}" class="btn btn-secondary">Enquire This Division</a>
            ${
              div.externalUrl
                ? `<a href="${esc(div.externalUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Visit Official Josiyar.in ↗</a>`
                : ""
            }
          </div>
        </div>

        <div class="lvl2-hero-visual">
          <div class="lvl2-image-frame">
            <img src="${esc(div.image)}" alt="${esc(div.imageAlt)}" width="640" height="440" fetchpriority="high" />
            <div class="lvl2-image-caption">
              <span class="cap-tag">How Scavex Delivers</span>
              <p>${esc(div.approachNote)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="division-subcategories" aria-labelledby="subcats-heading">
    <div class="container">
      ${renderPillHeading({
        title: `Subcategories in ${div.shortTitle}`,
        actionHref: "#division-subcategories",
        icon: div.icon,
      })}
      <p class="section-lead-clean reveal" id="subcats-heading">
        Select any of the ${div.totalSubcategories} specialised subcategories below to browse all individual specialist service pages inside this division.
      </p>

      <div class="lvl2-sub-grid">
        ${div.subcategories
          .map(
            (sub) => `
        <article class="lvl2-sub-card reveal">
          <a href="${esc(sub.url)}" class="lvl2-sub-link" aria-label="Explore subcategory ${esc(sub.title)}">
            <div class="lvl2-sub-thumb">
              <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" loading="lazy" width="480" height="280" />
              <span class="lvl2-sub-num">${esc(sub.number)}</span>
              <span class="lvl2-sub-count">${sub.items.length} Services</span>
            </div>
            <div class="lvl2-sub-content">
              <h3>${esc(sub.title)}</h3>
              <p>${esc(sub.focus)}</p>
              <ul class="lvl2-item-pills" aria-label="Included services preview">
                ${sub.items.map((it) => `<li>${esc(it.title)}</li>`).join("")}
              </ul>
              <span class="lvl2-sub-cta">Explore Subcategory (${sub.items.length} Pages) →</span>
            </div>
          </a>
        </article>`
          )
          .join("")}
      </div>

      ${
        div.disclaimer
          ? `
      <aside class="compliance-callout reveal" role="note" aria-label="Regulatory & Scope Notice">
        <span class="compliance-tag">Scope &amp; Regulatory Notice</span>
        <p>${esc(div.disclaimer)}</p>
      </aside>`
          : ""
      }

      ${renderDivisionTopicTags(div)}

      <nav class="seq-pager reveal" aria-label="Navigate Divisions">
        <a href="${esc(prevDiv.url)}" class="seq-pager-btn">
          <span class="seq-dir">← Previous Division (${esc(prevDiv.number)})</span>
          <strong>${esc(prevDiv.shortTitle)}</strong>
        </a>
        <a href="/index.html#what-we-offer" class="seq-pager-home">All 26 Divisions</a>
        <a href="${esc(nextDiv.url)}" class="seq-pager-btn is-next">
          <span class="seq-dir">Next Division (${esc(nextDiv.number)}) →</span>
          <strong>${esc(nextDiv.shortTitle)}</strong>
        </a>
      </nav>
    </div>
  </section>`;
}

/* ============================================================================
   LEVEL 3 — SUBCATEGORY INDEX PAGE (/services/<div-slug>/<sub-slug>/index.html)
============================================================================ */
export function renderSubcategoryPage(div, sub) {
  const theme = getTheme(div.themeVariant);
  const siblings = div.subcategories.filter((s) => s.slug !== sub.slug);

  return `
  <section class="lvl3-hero ${esc(theme.patternClass)}" style="background:${esc(theme.heroBg)};">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/index.html">Home</a>
        <span aria-hidden="true">›</span>
        <a href="${esc(div.url)}">Division ${esc(div.number)} · ${esc(div.shortTitle)}</a>
        <span aria-hidden="true">›</span>
        <span aria-current="page">${esc(sub.title)}</span>
      </nav>

      <div class="lvl3-hero-split">
        <div class="lvl3-hero-left">
          <div class="lvl-badges-row">
            <span class="lvl-badge" style="background:${esc(theme.pillBg)};border-color:${esc(theme.pillBorder)};color:${esc(theme.accent)};">
              ${getIcon(div.icon)} Subcategory ${esc(sub.number)}
            </span>
            <a href="${esc(div.url)}" class="lvl-badge-neutral">Parent: ${esc(div.shortTitle)}</a>
          </div>
          <div class="scavex-h1-box">
            <h1>${esc(sub.title)}</h1>
          </div>
          <p class="lvl3-lead">${esc(sub.overview)}</p>
          <div class="lvl3-why-box">
            <strong>Why It Matters</strong>
            <p>${esc(sub.whyItMatters)}</p>
          </div>
          <div class="lvl-action-row">
            <a href="#subcategory-services" class="btn btn-primary">View All ${sub.items.length} Services ↓</a>
            <a href="/contact.html?division=${esc(div.slug)}&subcategory=${esc(sub.slug)}" class="btn btn-secondary">Request Consultation</a>
          </div>
        </div>
        <div class="lvl3-hero-right">
          <div class="lvl3-media-card">
            <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" width="600" height="400" fetchpriority="high" />
            <div class="lvl3-media-strip">
              <div><span>Parent Division</span><strong>${esc(div.shortTitle)}</strong></div>
              <div><span>Services</span><strong>${sub.items.length} Dedicated</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="subcategory-services" aria-labelledby="services-list-heading">
    <div class="container">
      ${renderPillHeading({
        title: `Individual Services in ${sub.title}`,
        actionHref: "#subcategory-services",
        icon: div.icon,
      })}
      <p class="section-lead-clean reveal" id="services-list-heading">
        Click any specialist service below to open its full, detailed, standalone page covering capabilities, 4-stage delivery, applications, and FAQs.
      </p>

      <div class="lvl3-items-grid">
        ${sub.items
          .map(
            (item) => `
        <article class="lvl3-item-card reveal">
          <a href="${esc(item.url)}" class="lvl3-item-link">
            <div class="lvl3-item-top">
              <img src="${esc(item.image)}" alt="${esc(item.imageAlt)}" loading="lazy" width="440" height="250" />
              <span class="lvl3-item-num">${esc(item.number)}</span>
              <span class="lvl3-item-mode">${esc(item.modeLabel)}</span>
            </div>
            <div class="lvl3-item-body">
              <h3>${esc(item.title)}</h3>
              <p>${esc(item.whatScavexOffers)}</p>
              <div class="lvl3-item-cta-row">
                <span class="lvl3-item-cta">Read Full Details →</span>
              </div>
            </div>
          </a>
        </article>`
          )
          .join("")}
      </div>

      ${
        siblings.length > 0
          ? `
      <div class="siblings-strip reveal">
        <div class="siblings-head">
          <h2>Other Subcategories in ${esc(div.shortTitle)}</h2>
          <a href="${esc(div.url)}" class="text-link">← Back to Division ${esc(div.number)}</a>
        </div>
        <div class="siblings-cards-row ux-swipe-bar" data-swipe-hint="Swipe to explore sibling subcategories →">
          ${siblings
            .map(
              (sib) => `
          <a href="${esc(sib.url)}" class="sib-pill-card">
            <span class="sib-num">${esc(sib.number)}</span>
            <strong>${esc(sib.title)}</strong>
            <small>${sib.items.length} services →</small>
          </a>`
            )
            .join("")}
        </div>
      </div>`
          : ""
      }

      ${
        div.disclaimer
          ? `
      <aside class="compliance-callout reveal" role="note" aria-label="Regulatory Notice">
        <span class="compliance-tag">Statutory &amp; Scope Notice</span>
        <p>${esc(div.disclaimer)}</p>
      </aside>`
          : ""
      }
      ${renderDivisionTopicTags(div)}
    </div>
  </section>`;
}

/* ============================================================================
   LEVEL 4 — INDIVIDUAL COMPLETE SERVICE PAGE
   /services/<div-slug>/<sub-slug>/<item-slug>.html
   100% scrollable, zero hidden tab content, swipeable process & gallery sliders
============================================================================ */
export function renderServiceDetailPage(div, sub, item, itemIdx = 0) {
  const theme = getTheme(div.themeVariant);
  const prevItem = sub.items[(itemIdx - 1 + sub.items.length) % sub.items.length];
  const nextItem = sub.items[(itemIdx + 1) % sub.items.length];
  const heroVariantIdx = (itemIdx + parseInt(div.number, 10)) % 3;
  const heroModeClass = ["lvl4-hero-split", "lvl4-hero-framed", "lvl4-hero-editorial"][heroVariantIdx];

  const rawSlides = [
    { src: item.image, caption: `${item.title} — Primary Practice Focus`, tag: div.shortTitle },
    { src: item.secondaryImage, caption: `${sub.title} — Operational Environment`, tag: item.modeLabel },
    { src: sub.image, caption: `${sub.title} Coordination`, tag: `Division ${div.number}` },
    { src: div.image, caption: `${div.title} Operations`, tag: "Domain Overview" },
    ...(div.imagesPool || []).map((imgSrc, i) => ({
      src: imgSrc,
      caption: `${div.shortTitle} — Applied Workflow View ${i + 1}`,
      tag: sub.title,
    })),
  ];
  const seenSlideSrc = new Set();
  const gallerySlides = rawSlides.filter((sl) => {
    if (!sl.src || seenSlideSrc.has(sl.src)) return false;
    seenSlideSrc.add(sl.src);
    return true;
  }).slice(0, 4);

  const otherSubItems = sub.items.filter((i) => i.slug !== item.slug);

  return `
  <section class="lvl4-hero ${esc(theme.patternClass)} ${heroModeClass}" style="background:${esc(theme.heroBg)};">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/index.html">Home</a>
        <span aria-hidden="true">›</span>
        <a href="${esc(div.url)}">${esc(div.shortTitle)}</a>
        <span aria-hidden="true">›</span>
        <a href="${esc(sub.url)}">${esc(sub.title)}</a>
        <span aria-hidden="true">›</span>
        <span aria-current="page">${esc(item.title)}</span>
      </nav>

      <div class="lvl4-hero-layout">
        <div class="lvl4-hero-copy">
          <div class="lvl-badges-row">
            <span class="lvl-badge" style="background:${esc(theme.pillBg)};border-color:${esc(theme.pillBorder)};color:${esc(theme.accent)};">
              ${getIcon(div.icon)} Service ${esc(item.number)} · ${esc(item.modeLabel)}
            </span>
            <a href="${esc(sub.url)}" class="lvl-badge-neutral">${esc(sub.title)}</a>
          </div>
          <div class="scavex-h1-box">
            <h1>${esc(item.title)}</h1>
          </div>
          <p class="lvl4-lead">${esc(item.summary)}</p>
          <div class="lvl-action-row">
            <a href="/contact.html?division=${esc(div.slug)}&service=${encodeURIComponent(item.title)}" class="btn btn-primary">Enquire About ${esc(item.title)} →</a>
            <a href="${esc(sub.url)}" class="btn btn-secondary">← All in ${esc(sub.title)}</a>
            ${
              div.externalUrl
                ? `<a href="${esc(div.externalUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Visit Josiyar.in ↗</a>`
                : ""
            }
          </div>
        </div>
        <div class="lvl4-hero-media">
          <div class="lvl4-img-wrap">
            <img src="${esc(item.image)}" alt="${esc(item.imageAlt)}" width="620" height="410" fetchpriority="high" />
            <div class="lvl4-img-badge">${esc(div.shortTitle)} · ${esc(item.number)}</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Sticky Section Scroll-Spy Bar (Never Hides Content) -->
  <div class="lvl4-spy-wrap">
    <div class="container">
      <nav class="lvl4-spy-nav" aria-label="Jump to section">
        <a href="#sec-overview" data-scroll-spy="sec-overview" class="spy-link is-active">Overview</a>
        <a href="#sec-diagram" data-scroll-spy="sec-diagram" class="spy-link">Blueprint Diagram</a>
        <a href="#sec-capabilities" data-scroll-spy="sec-capabilities" class="spy-link">Capabilities &amp; Specs</a>
        <a href="#sec-process" data-scroll-spy="sec-process" class="spy-link">4-Stage Process</a>
        <a href="#sec-readiness" data-scroll-spy="sec-readiness" class="spy-link">Performance Graph</a>
        <a href="#sec-gallery" data-scroll-spy="sec-gallery" class="spy-link">Gallery</a>
        <a href="#sec-faq" data-scroll-spy="sec-faq" class="spy-link">Key FAQs</a>
      </nav>
    </div>
  </div>

  <!-- Section 1: Plain-English Overview & Scavex Offering -->
  <section class="section lvl4-section" id="sec-overview">
    <div class="container">
      <div class="lvl4-two-col">
        <article class="lvl4-info-card reveal">
          <span class="eyebrow-tag">01 · What This Service Means</span>
          <h2>Understanding ${esc(item.title)}</h2>
          <p>${esc(item.whatItMeans)}</p>
          <p class="lvl4-context-note">Within <strong>${esc(div.title)}</strong>, clients rely on clear scope boundaries before committing capital or timelines.</p>
        </article>
        <article class="lvl4-info-card is-accent reveal">
          <span class="eyebrow-tag">02 · What Scavex Delivers</span>
          <h2>Our Execution Commitment</h2>
          <p>${esc(item.whatScavexOffers)}</p>
          <p class="lvl4-context-note">${esc(div.approachNote)}</p>
        </article>
      </div>
    </div>
  </section>

  <!-- Section 1B: Unique Industry Architecture / Flow / Cultural Diagram -->
  <section class="section lvl4-section lvl4-diagram-band" id="sec-diagram">
    <div class="container">
      ${renderDomainDiagram(div, sub, item, theme)}
    </div>
  </section>

  <!-- Section 2: Detailed Capabilities & Real-World Applications -->
  <section class="section lvl4-section lvl4-tint-bg" id="sec-capabilities">
    <div class="container">
      <div class="lvl4-cap-split">
        <div class="reveal">
          <span class="eyebrow-tag">03 · Core Deliverables</span>
          <h2 class="sec-sub-h2">Included Scope &amp; Capabilities</h2>
          <ul class="lvl4-check-list">
            ${item.capabilities
              .map(
                (capText, cIdx) => `
            <li>
              <span class="chk-num">0${cIdx + 1}</span>
              <div>
                <strong>${esc(capText)}</strong>
                <small>Managed transparently inside ${esc(sub.title)} with direct client coordination.</small>
              </div>
            </li>`
              )
              .join("")}
          </ul>
        </div>
        <div class="reveal">
          <span class="eyebrow-tag">04 · Industry Fit</span>
          <h2 class="sec-sub-h2">Where Businesses Apply This</h2>
          <div class="lvl4-app-cards">
            ${item.applications
              .map(
                (appText, aIdx) => `
            <div class="lvl4-app-card">
              <span class="app-badge">Use Case 0${aIdx + 1}</span>
              <p>${esc(appText)}</p>
            </div>`
              )
              .join("")}
          </div>
        </div>
      </div>
      ${renderDomainSpecMatrix(div, sub, item)}
    </div>
  </section>

  <!-- Section 3: Swipeable 4-Stage Process Timeline -->
  <section class="section lvl4-section" id="sec-process">
    <div class="container">
      <div class="lvl4-sec-header reveal">
        <span class="eyebrow-tag">05 · Step-By-Step Workflow</span>
        <h2>How ${esc(item.title)} Is Executed</h2>
        <p>Swipe horizontally or scroll across our structured four-stage delivery sequence designed for zero ambiguity.</p>
      </div>

      <div class="sub-creative-slider ux-swipe-bar reveal" data-swipe-hint="Swipe across the 4 stages →">
        ${item.processSteps
          .map(
            (st) => `
        <article class="stage-slide-card">
          <div class="stage-slide-head">
            <span class="stage-code">Stage ${esc(st.stage)}</span>
            <span class="stage-dot" style="background:${esc(theme.accent)};"></span>
          </div>
          <h3>${esc(st.title)}</h3>
          <p>${esc(st.desc)}</p>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- Section 4: Visual Governance & Readiness SVG Chart -->
  <section class="section lvl4-section lvl4-tint-bg" id="sec-readiness">
    <div class="container">
      <div class="lvl4-sec-header reveal">
        <span class="eyebrow-tag">06 · Analytical Benchmarks &amp; Visuals</span>
        <h2>Service Performance &amp; Governance Graph</h2>
        <p>Visual model tailored to ${esc(item.title)} inside ${esc(div.title)}.</p>
      </div>

      ${renderDomainGraph(div, sub, item, itemIdx, theme)}
    </div>
  </section>

  <!-- Section 5: Visual Context Carousel (Swipeable Gallery) -->
  <section class="section lvl4-section" id="sec-gallery">
    <div class="container">
      <div class="lvl4-sec-header reveal">
        <span class="eyebrow-tag">07 · Visual Context</span>
        <h2>${esc(div.shortTitle)} &amp; ${esc(sub.title)} Imagery</h2>
      </div>
      <div class="viz-visible-slider ux-swipe-bar reveal" data-swipe-hint="Swipe visual showcase →">
        ${gallerySlides
          .map(
            (slide) => `
        <figure class="viz-gallery-card">
          <div class="viz-gallery-img">
            <img src="${esc(slide.src)}" alt="${esc(slide.caption)}" loading="lazy" width="420" height="270" />
            <span>${esc(slide.tag)}</span>
          </div>
          <figcaption>${esc(slide.caption)}</figcaption>
        </figure>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- Section 6: Open FAQs & Statutory Notice -->
  <section class="section lvl4-section lvl4-tint-bg" id="sec-faq">
    <div class="container">
      <div class="lvl4-sec-header reveal">
        <span class="eyebrow-tag">08 · Common Questions &amp; Compliance</span>
        <h2>Frequently Asked Questions</h2>
      </div>

      <div class="faq-open-grid faq-stack reveal">
        ${item.faqs
          .map(
            (faq, fIdx) => `
        <details class="faq-item-box faq-item" ${fIdx === 0 ? "open" : ""}>
          <summary>${esc(faq.q)}</summary>
          <div class="faq-answer"><p>${esc(faq.a)}</p></div>
        </details>`
          )
          .join("")}
      </div>

      ${
        div.disclaimer
          ? `
      <aside class="compliance-callout reveal" role="note" aria-label="Regulatory Notice">
        <span class="compliance-tag">Important Legal &amp; Regulatory Note</span>
        <p>${esc(div.disclaimer)}</p>
      </aside>`
          : ""
      }

      ${
        otherSubItems.length > 0
          ? `
      <div class="related-services-strip reveal">
        <div class="siblings-head">
          <h3>Related Services Inside ${esc(sub.title)}</h3>
          <a href="${esc(sub.url)}" class="text-link">View Full Subcategory →</a>
        </div>
        <div class="related-pills-wrap">
          ${otherSubItems
            .map(
              (relIt) => `<a href="${esc(relIt.url)}" class="related-svc-pill">${esc(relIt.title)} →</a>`
            )
            .join("")}
        </div>
      </div>`
          : ""
      }

      ${renderDivisionTopicTags(div)}

      <div class="lvl4-cta-banner reveal">
        <div>
          <span class="eyebrow-tag">Ready to Discuss Requirements?</span>
          <h2>Connect Regarding ${esc(item.title)}</h2>
          <p>Speak directly with Scavex Ventures India Pvt Ltd on +91 93630 65266 or send your project brief online.</p>
        </div>
        <div class="lvl-action-row">
          <a href="/contact.html?division=${esc(div.slug)}&service=${encodeURIComponent(item.title)}" class="btn btn-primary">Send Business Enquiry →</a>
          <a href="tel:+919363065266" class="btn btn-secondary">Call +91 93630 65266</a>
        </div>
      </div>

      <nav class="seq-pager reveal" aria-label="Navigate Services">
        <a href="${esc(prevItem.url)}" class="seq-pager-btn">
          <span class="seq-dir">← Previous Service</span>
          <strong>${esc(prevItem.title)}</strong>
        </a>
        <a href="${esc(sub.url)}" class="seq-pager-home">Back to ${esc(sub.title)}</a>
        <a href="${esc(nextItem.url)}" class="seq-pager-btn is-next">
          <span class="seq-dir">Next Service →</span>
          <strong>${esc(nextItem.title)}</strong>
        </a>
      </nav>
    </div>
  </section>`;
}

/* ============================================================================
   PART 2 — CORPORATE CAPABILITIES HUB & DETAIL PAGES (/corporate/...)
============================================================================ */
export function renderCorporateHubPage(corporateCategories) {
  const totalCorpItems = corporateCategories.reduce((a, c) => a + c.totalItems, 0);
  return `
  <section class="corp-hero">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/index.html">Home</a>
        <span aria-hidden="true">›</span>
        <a href="/about.html">About Us</a>
        <span aria-hidden="true">›</span>
        <span aria-current="page">Corporate Capabilities &amp; Governance</span>
      </nav>

      <div class="corp-hero-box">
        <span class="eyebrow-tag">Part 2 · Corporate Structure &amp; Governance (Sections 27–37)</span>
        <div class="scavex-h1-box">
          <h1>Corporate Information &amp; Institutional Capabilities</h1>
        </div>
        <p>Separate from Scavex Ventures' 26 commercial service divisions, our registered Memorandum of Association and corporate structure encompass ${corporateCategories.length} institutional capability areas covering ${totalCorpItems} governance topics—from joint ventures and IP rights to treasury, employee welfare, and global branch administration.</p>
        <div class="lvl-action-row">
          <a href="#corp-grid" class="btn btn-primary">Browse 11 Corporate Sections ↓</a>
          <a href="/index.html#what-we-offer" class="btn btn-secondary">View 26 Customer Divisions</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="corp-grid">
    <div class="container">
      ${renderPillHeading({
        title: "Corporate & Statutory Capabilities (27–37)",
        actionHref: "#corp-grid",
        icon: "landmark",
      })}
      <p class="section-lead-clean reveal">Select any corporate governance area below to explore its dedicated statutory capability pages.</p>

      <div class="corp-cat-grid">
        ${corporateCategories
          .map(
            (cap) => `
        <article class="corp-cat-card reveal">
          <a href="${esc(cap.url)}" class="corp-cat-link">
            <div class="corp-cat-media">
              <img src="${esc(cap.image)}" alt="${esc(cap.title)}" loading="lazy" width="460" height="240" />
              <span class="corp-num">Section ${esc(cap.number)}</span>
              <span class="corp-count">${cap.totalItems} Pages</span>
            </div>
            <div class="corp-cat-body">
              <h3>${esc(cap.title)}</h3>
              <p>${esc(cap.summary)}</p>
              <span class="corp-cat-cta">Open Corporate Section →</span>
            </div>
          </a>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </section>`;
}

export function renderCorporateCategoryPage(cap, corporateCategories) {
  const idx = corporateCategories.findIndex((c) => c.slug === cap.slug);
  const prevCap = corporateCategories[(idx - 1 + corporateCategories.length) % corporateCategories.length];
  const nextCap = corporateCategories[(idx + 1) % corporateCategories.length];

  return `
  <section class="corp-hero">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/index.html">Home</a>
        <span aria-hidden="true">›</span>
        <a href="/corporate/index.html">Corporate Capabilities</a>
        <span aria-hidden="true">›</span>
        <span aria-current="page">Section ${esc(cap.number)} · ${esc(cap.shortTitle)}</span>
      </nav>

      <div class="lvl3-hero-split">
        <div class="lvl3-hero-left">
          <span class="eyebrow-tag">Corporate Section ${esc(cap.number)} of 37</span>
          <div class="scavex-h1-box">
            <h1>${esc(cap.title)}</h1>
          </div>
          <p class="lvl3-lead">${esc(cap.intro)}</p>
          <div class="lvl-action-row">
            <a href="#corp-items-list" class="btn btn-primary">Explore ${cap.totalItems} Capabilities ↓</a>
            <a href="/contact.html?division=general-corporate&subject=${encodeURIComponent(cap.title)}" class="btn btn-secondary">Institutional Enquiry</a>
          </div>
        </div>
        <div class="lvl3-hero-right">
          <div class="lvl3-media-card">
            <img src="${esc(cap.image)}" alt="${esc(cap.title)}" width="580" height="380" fetchpriority="high" />
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="corp-items-list">
    <div class="container">
      ${renderPillHeading({
        title: `Capabilities Under ${cap.shortTitle}`,
        actionHref: "#corp-items-list",
        icon: "landmark",
      })}

      <div class="corp-items-grid">
        ${cap.items
          .map(
            (item) => `
        <article class="corp-item-card reveal">
          <a href="${esc(item.url)}" class="corp-item-link">
            <span class="corp-item-num">${esc(item.number)}</span>
            <h3>${esc(item.title)}</h3>
            <p>${esc(item.summary)}</p>
            <span class="corp-cat-cta">Read Governance Brief →</span>
          </a>
        </article>`
          )
          .join("")}
      </div>

      <aside class="compliance-callout reveal" role="note">
        <span class="compliance-tag">Corporate Governance &amp; Legal Clarification</span>
        <p>${esc(cap.disclaimer)}</p>
      </aside>

      <nav class="seq-pager reveal" aria-label="Navigate Corporate Sections">
        <a href="${esc(prevCap.url)}" class="seq-pager-btn">
          <span class="seq-dir">← Previous (${esc(prevCap.number)})</span>
          <strong>${esc(prevCap.shortTitle)}</strong>
        </a>
        <a href="/corporate/index.html" class="seq-pager-home">Corporate Hub</a>
        <a href="${esc(nextCap.url)}" class="seq-pager-btn is-next">
          <span class="seq-dir">Next (${esc(nextCap.number)}) →</span>
          <strong>${esc(nextCap.shortTitle)}</strong>
        </a>
      </nav>
    </div>
  </section>`;
}

/* ============================================================================
   LEVEL 1B — DEDICATED /services DIRECTORY PAGE (/services/index.html -> /services)
   Shows Services Alone: 26 Divisions Grid + Full 313-Service Index Directory
============================================================================ */
export function renderServicesDirectoryPage(allDivisions, mainGridHtml) {
  const totalSubs = allDivisions.reduce((a, d) => a + d.subcategories.length, 0);
  const totalSvcs = allDivisions.reduce((a, d) => a + d.totalServices, 0);

  return `
  <section class="lvl2-hero theme-grid-consulting" style="background:linear-gradient(135deg,#FFFFFF 0%,#F4FAF6 100%);">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span aria-hidden="true">›</span>
        <span aria-current="page">All Business Services</span>
      </nav>

      <div class="corp-hero-box">
        <span class="eyebrow-tag">Complete Service Catalog · ${allDivisions.length} Divisions · ${totalSvcs} Services</span>
        <div class="scavex-h1-box">
          <h1>All Scavex Business Divisions &amp; Services</h1>
        </div>
        <p>From Vedic Astrology to Artificial Intelligence—select any of Scavex Ventures' ${allDivisions.length} commercial business divisions below to explore its ${totalSubs} focused subcategories and ${totalSvcs} specialist services.</p>
        <div class="lvl-kpi-strip">
          <div class="lvl-kpi-box">
            <strong>${allDivisions.length}</strong>
            <span>Divisions</span>
          </div>
          <div class="lvl-kpi-box">
            <strong>${totalSubs}</strong>
            <span>Subcategories</span>
          </div>
          <div class="lvl-kpi-box">
            <strong>${totalSvcs}</strong>
            <span>Services</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-surface" id="all-divisions-directory">
    <div class="container">
      ${renderPillHeading({
        title: `Explore All 26 Business Divisions`,
        actionHref: "/contact",
        icon: "briefcase",
      })}
      ${mainGridHtml}

      <aside class="compliance-callout reveal" role="note" aria-label="Architecture & Regulatory Note" style="margin-top:34px;">
        <span class="compliance-tag">Navigation Structure &amp; Compliance</span>
        <p>Click any Business Division above to view its Subcategories, and select any Subcategory to inspect detailed service scopes, workflow blueprints, and statutory compliance boundaries. Institutional governance pillars (Sections 27–37) are published separately under <a href="/corporate" style="color:var(--scavex-green-accessible);font-weight:700;">Corporate Capabilities</a>.</p>
      </aside>
    </div>
  </section>`;
}

export function renderCorporateItemPage(cap, item) {
  const idx = cap.items.findIndex((i) => i.slug === item.slug);
  const prevIt = cap.items[(idx - 1 + cap.items.length) % cap.items.length];
  const nextIt = cap.items[(idx + 1) % cap.items.length];

  return `
  <section class="corp-hero">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/index.html">Home</a>
        <span aria-hidden="true">›</span>
        <a href="/corporate/index.html">Corporate Capabilities</a>
        <span aria-hidden="true">›</span>
        <a href="${esc(cap.url)}">${esc(cap.shortTitle)}</a>
        <span aria-hidden="true">›</span>
        <span aria-current="page">${esc(item.title)}</span>
      </nav>

      <div class="corp-item-hero-box">
        <span class="eyebrow-tag">Corporate Governance ${esc(item.number)} · ${esc(cap.title)}</span>
        <div class="scavex-h1-box">
          <h1>${esc(item.title)}</h1>
        </div>
        <p class="lvl4-lead">${esc(item.whatItIs)}</p>
        <div class="lvl-action-row">
          <a href="/contact.html?division=general-corporate&subject=${encodeURIComponent(item.title)}" class="btn btn-primary">Institutional Enquiry →</a>
          <a href="${esc(cap.url)}" class="btn btn-secondary">← All in ${esc(cap.shortTitle)}</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="lvl4-cap-split">
        <article class="lvl4-info-card reveal">
          <span class="eyebrow-tag">Institutional Scope</span>
          <h2>How This Capability Operates</h2>
          <ul class="lvl4-check-list">
            ${item.governanceScope
              .map(
                (line, i) => `
            <li>
              <span class="chk-num">0${i + 1}</span>
              <div><strong>${esc(line)}</strong></div>
            </li>`
              )
              .join("")}
          </ul>
        </article>
        <article class="lvl4-info-card is-accent reveal">
          <span class="eyebrow-tag">Counterparty Relevance</span>
          <h2>Why Stakeholders Review This</h2>
          <div class="lvl4-app-cards">
            ${item.relevanceList
              .map(
                (line, i) => `
            <div class="lvl4-app-card">
              <span class="app-badge">Point 0${i + 1}</span>
              <p>${esc(line)}</p>
            </div>`
              )
              .join("")}
          </div>
        </article>
      </div>

      <aside class="compliance-callout reveal" role="note">
        <span class="compliance-tag">Statutory Compliance Notice</span>
        <p>${esc(cap.disclaimer)}</p>
      </aside>

      <nav class="seq-pager reveal" aria-label="Navigate Corporate Items">
        <a href="${esc(prevIt.url)}" class="seq-pager-btn">
          <span class="seq-dir">← Previous</span>
          <strong>${esc(prevIt.title)}</strong>
        </a>
        <a href="${esc(cap.url)}" class="seq-pager-home">Back to ${esc(cap.shortTitle)}</a>
        <a href="${esc(nextIt.url)}" class="seq-pager-btn is-next">
          <span class="seq-dir">Next →</span>
          <strong>${esc(nextIt.title)}</strong>
        </a>
      </nav>
    </div>
  </section>`;
}
