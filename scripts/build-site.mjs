import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { COMPANY, CATEGORIES } from "./catalog.mjs";
import { CATEGORY_THEMES } from "./category-themes.mjs";
import { composeCategoryPage } from "./category-layouts.mjs";
import { composeSubcategoryPage } from "./subcategory-layouts.mjs";

const ROOT = process.cwd();
const BUSINESSES_DIR = path.join(ROOT, "businesses");
fs.mkdirSync(BUSINESSES_DIR, { recursive: true });

function assetHash(relPath) {
  try {
    const buf = fs.readFileSync(path.join(ROOT, relPath));
    return crypto.createHash("md5").update(buf).digest("hex").slice(0, 8);
  } catch {
    return "1";
  }
}

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const CAT_GROUP_MAP = {
  "corporate-consulting": "advisory",
  "political-public-affairs": "advisory",
  "social-development": "advisory",
  "maritime-engineering": "industrial",
  "industrial-trade": "industrial",
  "cinema-media": "media-tech",
  "technology-finance": "media-tech",
  "agriculture-animal-husbandry": "agri-eco",
  "infrastructure-real-estate": "agri-eco",
  "environmental-management": "agri-eco",
  "astrology-spirituality": "wellness",
  "sports-wellness": "wellness",
};

const ICONS = {
  briefcase: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  ship: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/></svg>`,
  film: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/></svg>`,
  sparkles: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>`,
  landmark: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`,
  factory: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/></svg>`,
  cpu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
  sprout: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>`,
  building: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>`,
  recycle: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12"/><path d="m14 16-3 3 3 3"/><path d="M8.293 13.596 7.196 9.5 3.1 10.598"/><path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"/><path d="m13.378 9.633 4.096 1.098 1.097-4.096"/></svg>`,
  heart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  activity: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
};

/* Coralgenz-Inspired Pure GUI Separated Pill Headings (No extra content clutter on headings) */
const ARROW_UP_RIGHT = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`;

function renderPillHeader({ title, href = "", icon = "briefcase" }) {
  const badgeInner = `${ICONS[icon] || ICONS.briefcase}${ARROW_UP_RIGHT}`;

  return `
  <div class="scavex-pill-header reveal">
    <div class="scavex-pill-left">
      <span class="scavex-pill-bar" aria-hidden="true"></span>
      <h2 class="scavex-pill-title">${esc(title)}</h2>
    </div>
    ${
      href
        ? `<a href="${esc(href)}" class="scavex-pill-badge" title="${esc(title)}" aria-label="${esc(title)}">${badgeInner}</a>`
        : `<div class="scavex-pill-badge" aria-hidden="true">${badgeInner}</div>`
    }
  </div>`;
}

function renderArchHead({ title, actionHref = "", icon = "briefcase" }) {
  return renderPillHeader({ title, href: actionHref, icon });
}

function renderBracketHead({ title, href = "", icon = "briefcase" }) {
  return renderPillHeader({ title, href, icon });
}

function renderCenterHead({ title, icon = "sparkles" }) {
  return renderPillHeader({ title, href: "", icon });
}

function renderHeader(activePath) {
  const megaCards = CATEGORIES.map(
    (cat) => `
    <div class="mega-cat-card">
      <a href="/businesses/${esc(cat.slug)}.html" class="mega-cat-link">
        <span class="mega-cat-num">${esc(cat.number)}</span>
        <span>${esc(cat.title)}</span>
      </a>
      <div class="mega-sub-links">
        ${cat.subcategories
        .map(
          (sub) =>
            `<a href="/businesses/${esc(sub.slug)}.html" class="mega-sub-pill">${esc(sub.title)}</a>`
        )
        .join("")}
      </div>
    </div>`
  ).join("");

  const mobileCatAccordions = CATEGORIES.map(
    (cat, idx) => `
    <div class="mobile-cat-group">
      <button type="button" class="mobile-cat-toggle" data-mobile-cat-toggle aria-expanded="${idx === 0 ? "true" : "false"}" aria-controls="mob-cat-${esc(cat.slug)}">
        <span><strong style="color:var(--scavex-gold-deep);margin-right:6px;">${esc(cat.number)}</strong>${esc(cat.shortTitle)}</span>
        <span aria-hidden="true">▾</span>
      </button>
      <div id="mob-cat-${esc(cat.slug)}" class="mobile-cat-items" ${idx === 0 ? "" : "hidden"}>
        <a href="/businesses/${esc(cat.slug)}.html" class="mobile-sub-item" style="color:var(--scavex-green-accessible);background:var(--bg-mint);">
          <span>Explore ${esc(cat.shortTitle)}</span><span>→</span>
        </a>
        ${cat.subcategories
        .map(
          (sub) =>
            `<a href="/businesses/${esc(sub.slug)}.html" class="mobile-sub-item"><span>${esc(sub.title)}</span><span>›</span></a>`
        )
        .join("")}
      </div>
    </div>`
  ).join("");

  return `
  <header class="site-header">
    <div class="header-brand-stripe"></div>
    <div id="header-nav-shell" class="container header-inner">
      <a href="/index.html" class="brand-link" aria-label="Scavex Ventures India Private Limited Home">
        <img src="/assets/images/scavex-logo.png" alt="Scavex Ventures India Private Limited Logo" width="160" height="50">
        <span class="brand-text">
          <strong>SCAVEX VENTURES</strong>
          <span>India Private Limited</span>
        </span>
      </a>

      <nav class="desktop-nav" aria-label="Primary Navigation">
        <a href="/index.html" class="nav-item-link" ${activePath === "/index.html" ? 'aria-current="page"' : ""}>Home</a>
        <a href="/about.html" class="nav-item-link" ${activePath === "/about.html" ? 'aria-current="page"' : ""}>About Us</a>
        <a href="/founder.html" class="nav-item-link" ${activePath === "/founder.html" ? 'aria-current="page"' : ""}>Founder</a>
        <button type="button" id="mega-menu-trigger" class="nav-mega-btn" aria-expanded="false" aria-controls="mega-menu-panel">
          <span>Our Businesses</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <a href="/industries.html" class="nav-item-link" ${activePath === "/industries.html" ? 'aria-current="page"' : ""}>Our Services</a>
        <a href="/initiatives.html" class="nav-item-link" ${activePath === "/initiatives.html" ? 'aria-current="page"' : ""}>Initiatives</a>
        <a href="/contact.html" class="nav-item-link" ${activePath === "/contact.html" ? 'aria-current="page"' : ""}>Contact Us</a>
      </nav>

      <div class="header-actions">
        <a href="/industries.html" class="btn btn-primary btn-sm header-cta">
          Explore Our Businesses
          <span class="btn-arrow" aria-hidden="true">→</span>
        </a>
        <button type="button" id="mobile-menu-open" class="mobile-menu-btn" aria-expanded="false" aria-controls="mobile-nav-drawer" aria-label="Open navigation menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          <span>Menu</span>
        </button>
      </div>

      <div id="mega-menu-panel" class="mega-menu" hidden>
        <div class="mega-menu-head">
          <div>
            <p style="font-size:0.72rem;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:var(--scavex-green-accessible);">
              3-Level Business Architecture · 12 Categories
            </p>
            <p style="font-size:0.86rem;color:var(--ink-body);margin-top:2px;">
              Select any main category or open an individual subcategory detail page.
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a href="/industries.html" class="btn btn-dark-ink btn-sm">Our Services →</a>
          </div>
        </div>
        <div class="mega-menu-grid">
          ${megaCards}
        </div>
      </div>
    </div>

    <dialog id="mobile-nav-drawer" class="mobile-drawer" aria-label="Mobile Navigation">
      <div class="mobile-drawer-panel">
        <div class="mobile-drawer-head">
          <a href="/index.html" class="brand-link">
            <img src="/assets/images/scavex-logo.png" alt="Scavex Ventures" width="136" height="42">
          </a>
          <button type="button" id="mobile-menu-close" class="mobile-menu-btn" aria-label="Close navigation menu">✕</button>
        </div>
        <div class="mobile-drawer-body">
          <nav aria-label="Mobile Primary">
            <ul class="mobile-nav-list">
              <li><a href="/index.html" class="mobile-nav-link" ${activePath === "/index.html" ? 'aria-current="page"' : ""}>Home</a></li>
              <li><a href="/about.html" class="mobile-nav-link" ${activePath === "/about.html" ? 'aria-current="page"' : ""}>About Us</a></li>
              <li><a href="/founder.html" class="mobile-nav-link" ${activePath === "/founder.html" ? 'aria-current="page"' : ""}>Founder &amp; MD</a></li>
              <li><a href="/industries.html" class="mobile-nav-link" ${activePath.startsWith("/businesses") || activePath === "/industries.html" ? 'aria-current="page"' : ""}>Our Services (12 Divisions)</a></li>
              <li><a href="/initiatives.html" class="mobile-nav-link" ${activePath === "/initiatives.html" ? 'aria-current="page"' : ""}>Initiatives</a></li>
              <li><a href="/contact.html" class="mobile-nav-link" ${activePath === "/contact.html" ? 'aria-current="page"' : ""}>Contact Us</a></li>
            </ul>
          </nav>

          <div style="margin:18px 0 10px;">
            <label for="mobile-cat-filter" class="visually-hidden">Filter categories or services</label>
            <input id="mobile-cat-filter" type="search" class="scavex-field" style="min-height:42px;padding:8px 12px;font-size:0.9rem;" placeholder="Quick filter categories (e.g., ship, film, vastu)...">
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;">
            ${mobileCatAccordions}
          </div>
        </div>
        <div class="mobile-drawer-foot">
          <a href="/industries.html" class="btn btn-primary">Explore Our Businesses →</a>
          <a href="/contact.html" class="btn btn-secondary">Contact Our Team</a>
        </div>
      </div>
    </dialog>
  </header>`;
}

function renderMobileDock(activePath) {
  return `
  <nav class="mobile-bottom-dock" aria-label="Mobile Quick Navigation">
    <a href="/index.html" class="dock-item" ${activePath === "/index.html" ? 'aria-current="page"' : ""}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
      <span>Home</span>
    </a>
    <a href="/about.html" class="dock-item" ${activePath === "/about.html" || activePath === "/founder.html" ? 'aria-current="page"' : ""}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      <span>About</span>
    </a>
    <a href="/industries.html" class="dock-item" ${activePath === "/industries.html" || activePath.startsWith("/businesses") ? 'aria-current="page"' : ""}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <span>Services</span>
    </a>
    <a href="/contact.html" class="dock-item is-primary" ${activePath === "/contact.html" ? 'aria-current="page"' : ""}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
      <span>Contact</span>
    </a>
  </nav>`;
}

function renderFooter() {
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="/index.html" class="inline-block">
            <img src="/assets/images/scavex-logo.png" alt="Scavex Ventures India Private Limited" width="170" height="53" loading="lazy">
          </a>
          <p style="margin-top:14px;font-weight:700;color:var(--ink-primary);font-size:0.95rem;">
            ${esc(COMPANY.name)}
          </p>
          <p style="margin-top:8px;font-size:0.86rem;line-height:1.62;color:var(--ink-body);max-width:360px;">
            Incorporated on ${esc(COMPANY.incorporationDate)}, connecting consulting, maritime engineering, media, traditional spiritual services, public affairs, industrial trade, technology, agriculture, infrastructure, environment, social welfare, and wellness.
          </p>
          <div style="margin-top:16px;" class="eyebrow-pill">
            <span class="eyebrow-dot"></span>
            ${esc(COMPANY.tagline)}
          </div>
        </div>

        <div>
          <h2 class="footer-heading">Main Business Categories</h2>
          <ul class="footer-links">
            ${CATEGORIES.slice(0, 6)
      .map(
        (c) =>
          `<li><a href="/businesses/${esc(c.slug)}.html">${esc(c.number)}. ${esc(c.shortTitle)}</a></li>`
      )
      .join("")}
            <li><a href="/industries.html" style="font-weight:700;color:var(--scavex-green-accessible);">View all 12 categories →</a></li>
          </ul>
        </div>

        <div>
          <h2 class="footer-heading">Quick Links &amp; Initiatives</h2>
          <ul class="footer-links">
            <li><a href="/index.html">Home</a></li>
            <li><a href="/about.html">About Us</a></li>
            <li><a href="/founder.html">Founder &amp; MD</a></li>
            <li><a href="/industries.html">Our Services</a></li>
            <li><a href="/initiatives.html">Initiatives &amp; Brands</a></li>
            <li><a href="/contact.html">Contact Us</a></li>
            <li style="margin-top:10px;"><a href="/businesses/scavex-uplift-india-foundation.html">Scavex Uplift India Foundation</a></li>
            <li><a href="https://josiyar.in/" target="_blank" rel="noopener noreferrer">Josiyar.in ↗</a></li>
          </ul>
        </div>

        <div>
          <h2 class="footer-heading">Verified Contact</h2>
          <ul class="footer-links" style="gap:10px;">
            <li><strong>Registered Office:</strong><br>${esc(COMPANY.address)}</li>
            <li><strong>Phone:</strong> <a href="${esc(COMPANY.phoneHref)}" style="font-weight:700;color:var(--scavex-green-accessible);">${esc(COMPANY.phone)}</a></li>
            <li><strong>Emails:</strong><br>
              ${COMPANY.emails.map((em) => `<a href="mailto:${esc(em)}" style="font-weight:600;color:var(--scavex-green-accessible);">${esc(em)}</a>`).join("<br>")}
            </li>
            <li><strong>Hours:</strong><br>${esc(COMPANY.hours)}</li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p style="font-size:0.78rem;line-height:1.65;color:var(--ink-muted);">
          ${esc(COMPANY.generalDisclaimer)}
        </p>
        <div class="footer-legal-bar">
          <p>© 2020–2026 ${esc(COMPANY.name)}. All Rights Reserved.</p>
          <div class="footer-legal-links">
            <a href="/privacy-policy.html">Privacy Policy</a>
            <a href="/terms.html">Terms &amp; Conditions</a>
            <a href="/disclaimer.html">Legal Disclaimer</a>
          </div>
        </div>
      </div>
    </div>
  </footer>`;
}

function renderDocument({ title, description, canonicalPath, activePath, bodyHtml, includeIntro = false, includeCatalogScript = false, jsonLd = null }) {
  const depth = String(canonicalPath || "").startsWith("/businesses/") ? 1 : 0;
  const prefix = depth === 1 ? "../" : "";
  const cssVersion = assetHash("assets/css/styles.css");
  const jsVersion = assetHash("assets/js/main.js");
  const catalogVersion = assetHash("assets/js/catalog-data.js");

  const rewriteBodyPaths = (htmlStr) =>
    String(htmlStr || "")
      .replace(/<img(?![^>]*decoding=)/g, '<img decoding="async"')
      .replace(/\b(src|href)="\/assets\/([^"]+)"/g, (_, attr, rest) => `${attr}="${prefix}assets/${rest}"`)
      .replace(/\b(href|data-base-href)="\/businesses\/([^"]*)"/g, (_, attr, rest) => `${attr}="${prefix}businesses/${rest}"`)
      .replace(/\b(href|data-base-href)="\/(index\.html|about\.html|founder\.html|industries\.html|initiatives\.html|contact\.html|privacy-policy\.html|terms\.html|disclaimer\.html)([^"]*)"/g, (_, attr, file, q) => `${attr}="${prefix}${file}${q}"`)
      .replace(/\bhref="\/"/g, `href="${prefix}index.html"`);

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.name,
    url: "https://scavex.in",
    logo: "https://scavex.in/assets/images/scavex-logo.png",
    foundingDate: "2020-12-16",
    founder: { "@type": "Person", name: COMPANY.founder.name },
    address: {
      "@type": "PostalAddress",
      streetAddress: "1/272 B, Vijaya Nagar, Erippalayam",
      addressLocality: "Udumalpet",
      addressRegion: "Tamil Nadu",
      postalCode: "642126",
      addressCountry: "IN",
    },
    contactPoint: [{ "@type": "ContactPoint", telephone: COMPANY.phone, email: "contact@scavex.in", contactType: "corporate enquiries" }],
  };

  const renderedShell = rewriteBodyPaths(`
  <div id="scroll-progress-bar" class="scroll-progress-bar" aria-hidden="true"></div>
  <a href="#main-content" class="skip-link">Skip to main content</a>
  ${includeIntro
      ? `
  <div id="scavex-logo-intro" class="logo-intro" role="dialog" aria-modal="true" aria-label="Scavex Ventures Introduction" hidden>
    <div class="logo-intro-card">
      <img src="/assets/images/scavex-logo.png" alt="Scavex Ventures India Private Limited Official Logo" width="310" height="97">
    </div>
    <p class="logo-intro-title">SCAVEX VENTURES</p>
    <p class="logo-intro-subtitle">INDIA PRIVATE LIMITED</p>
    <div class="logo-intro-rule" aria-hidden="true"></div>
    <p class="logo-intro-tagline">${esc(COMPANY.tagline)}</p>
    <button type="button" id="scavex-intro-skip" class="logo-intro-skip">Skip Intro</button>
  </div>`
      : ""
    }
  ${renderHeader(activePath)}
  <main id="main-content">
    ${bodyHtml}
  </main>
  ${renderFooter()}`);

  return `<!DOCTYPE html>
<html lang="en-IN" data-base-prefix="${prefix}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="https://scavex.in${esc(canonicalPath)}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="https://scavex.in${esc(canonicalPath)}">
  <meta property="og:image" content="https://scavex.in/assets/images/scavex-logo.png">
  <link rel="icon" href="${prefix}assets/images/scavex-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/css/styles.css">
  <script type="application/ld+json">${JSON.stringify(jsonLd || orgJsonLd)}</script>
</head>
<body>
  ${renderedShell}
  <script type="module" src="/assets/js/main.js"></script>
</body>
</html>`;
}

function renderCategoriesSectionContent() {
  const cards = CATEGORIES.map((cat) => {
    const group = CAT_GROUP_MAP[cat.slug] || "advisory";
    const kw = [cat.title, cat.shortTitle, cat.summary, ...cat.subcategories.map((s) => s.title)]
      .join(" ")
      .toLowerCase();
    const drawerId = `mob-sub-drawer-${cat.slug}`;

    return `
    <article class="service-card reveal" data-cat-group="${esc(group)}" data-cat-keywords="${esc(kw)}">
      <div class="service-card-banner">
        <img src="${esc(cat.image)}" alt="${esc(cat.imageAlt)}" loading="lazy">
        <span class="card-badge"><span>${esc(cat.number)}</span> Category</span>
      </div>
      <div class="service-card-body">
        <div class="card-head-row">
          <span class="card-icon">${ICONS[cat.icon] || ICONS.briefcase}</span>
          <h3 class="card-title"><a href="/businesses/${esc(cat.slug)}.html">${esc(cat.title)}</a></h3>
        </div>
        <p class="card-desc">${esc(cat.summary)}</p>

        <div class="card-sub-preview" aria-label="Subcategories in ${esc(cat.shortTitle)}">
          ${cat.subcategories
        .slice(0, 2)
        .map(
          (sub) =>
            `<a href="/businesses/${esc(sub.slug)}.html" class="card-sub-chip">${esc(sub.title)}</a>`
        )
        .join("")}
        </div>

        <div class="service-card-footer">
          <span class="card-meta">${cat.subcategories.length} Subcategor${cat.subcategories.length === 1 ? "y" : "ies"}</span>
          <button type="button" class="mobile-sub-toggle" data-mobile-sub-btn aria-expanded="false" aria-controls="${esc(drawerId)}">
            ${cat.subcategories.length} Services ▾
          </button>
          <a href="/businesses/${esc(cat.slug)}.html" class="card-link-cta">
            Explore
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </a>
        </div>
      </div>
      <div id="${esc(drawerId)}" class="mobile-sub-drawer" hidden>
        ${cat.subcategories
        .map(
          (sub) =>
            `<a href="/businesses/${esc(sub.slug)}.html">${esc(sub.title)} →</a>`
        )
        .join("")}
      </div>
    </article>`;
  }).join("");

  return `
  <div class="cat-filter-bar reveal">
    <div class="cat-filter-chips" role="group" aria-label="Filter categories by sector">
      <button type="button" class="cat-filter-chip" data-cat-group-filter="all" aria-pressed="true">All (12)</button>
      <button type="button" class="cat-filter-chip" data-cat-group-filter="advisory" aria-pressed="false">Advisory &amp; Public</button>
      <button type="button" class="cat-filter-chip" data-cat-group-filter="industrial" aria-pressed="false">Maritime &amp; Trade</button>
      <button type="button" class="cat-filter-chip" data-cat-group-filter="media-tech" aria-pressed="false">Media &amp; Tech</button>
      <button type="button" class="cat-filter-chip" data-cat-group-filter="agri-eco" aria-pressed="false">Agri, Infra &amp; Eco</button>
      <button type="button" class="cat-filter-chip" data-cat-group-filter="wellness" aria-pressed="false">Spiritual &amp; Wellness</button>
    </div>
    <div class="cat-filter-meta">
      <span id="cat-count-status" class="cat-count-status">Showing 12 of 12</span>
      <label for="cat-quick-search" class="visually-hidden">Filter business categories</label>
      <input id="cat-quick-search" type="search" class="cat-quick-search" placeholder="Filter categories (e.g., Maritime, Film, Textiles)...">
    </div>
  </div>

  <div id="main-categories-grid" class="categories-grid is-four-col">
    ${cards}
  </div>

  <div id="cat-filter-empty" hidden class="info-panel" style="margin-top:18px;text-align:center;">
    <p style="font-weight:700;">No categories matched that filter.</p>
    <p style="font-size:0.88rem;color:var(--ink-body);margin-top:4px;">Try switching back to "All (12)" or open the <a href="/industries.html" style="color:var(--scavex-green-accessible);font-weight:700;text-decoration:underline;">full Our Services page</a>.</p>
  </div>`;
}

function renderExplorerSection(isEmbedded = false) {
  const totalSubs = CATEGORIES.reduce((a, c) => a + c.subcategories.length, 0);
  const quickTopics = ["Ship Design", "Consulting", "Film", "Astrology", "Lobbying", "Textiles", "AI", "Cattle Feed", "Waste", "Yoga"];

  return `
  <div id="industry-explorer-root">
    <search class="exp-command-bar reveal">
      <form onsubmit="return false;">
        <div class="exp-search-row">
          <label for="explorer-search-input" class="visually-hidden">Search business areas or services</label>
          <div class="exp-search-wrap">
            <svg class="exp-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input id="explorer-search-input" type="search" class="exp-search-input" placeholder="Search services or industries (e.g., ship design, consulting, textiles, agriculture, yoga)...">
            <button type="button" id="explorer-search-clear" class="exp-search-clear" hidden aria-label="Clear search">Clear</button>
          </div>
          <span id="explorer-count-label" class="exp-status-pill">
            12 Business Areas · ${totalSubs} Services
          </span>
        </div>
      </form>
    </search>

    <div id="explorer-search-results" hidden style="margin-top:20px;" aria-live="polite"></div>

    <div id="explorer-mobile-stepper" class="exp-mobile-stepper" aria-label="Select a Business Area">
      <label for="exp-mobile-select" class="visually-hidden">Choose business area</label>
      <select id="exp-mobile-select" class="scavex-field" style="flex:1;min-height:42px;padding:8px 12px;font-size:0.9rem;font-weight:700;">
        ${CATEGORIES.map((c, i) => `<option value="${i}">${esc(c.number)} — ${esc(c.title)}</option>`).join("")}
      </select>
    </div>

    <div id="explorer-browse-layout" class="exp-browse-grid">
      <div id="explorer-tabs" class="exp-tabs-rail" aria-label="Select a Business Sector">
        ${CATEGORIES.map(
        (cat, i) => `
          <button type="button" class="exp-tab-card" data-cat-slug="${esc(cat.slug)}" aria-pressed="${i === 0 ? "true" : "false"}">
            <div class="exp-tab-thumb">
              <img src="${esc(cat.image)}" alt="${esc(cat.shortTitle)}" loading="lazy">
            </div>
            <div class="exp-tab-info">
              <span class="exp-tab-kicker">Division ${esc(cat.number)}</span>
              <span class="exp-tab-name">${esc(cat.shortTitle)}</span>
              <span class="exp-tab-subcount">${cat.subcategories.length} Services</span>
            </div>
            <span class="exp-tab-arrow" aria-hidden="true">→</span>
          </button>`
      ).join("")}
      </div>
      <div id="explorer-detail" class="exp-detail-console"></div>
    </div>

    ${isEmbedded
      ? `<div style="margin-top:26px;text-align:center;">
            <a href="/industries.html" class="btn btn-mint">Explore All Our Services →</a>
          </div>`
      : ""
    }
  </div>`;
}

fs.writeFileSync(
  path.join(ROOT, "assets/js/catalog-data.js"),
  `window.SCAVEX_CATEGORIES = ${JSON.stringify(CATEGORIES)};\n`
);

const totalSubcategories = CATEGORIES.reduce((s, c) => s + c.subcategories.length, 0);

const homeBody = `
  <!-- 03. PEAK-GUI HERO STAGE -->
  <section class="hero-light-modern">
    <div class="hero-light-bg" aria-hidden="true">
      <div class="hero-light-grid"></div>
    </div>

    <div class="container hero-grid">
      <div>
        <div class="hero-light-badge">
          <span class="badge-dot-pulse"></span>
          <span>${esc(COMPANY.heroEyebrow)}</span>
        </div>
        <h1 class="hero-title">
          Connecting Industries. <span class="text-brand-gradient">Creating Opportunities.</span> Building Tomorrow.
        </h1>
        <p class="hero-subtitle-accent">${esc(COMPANY.tagline)}</p>
        <p class="hero-desc">${esc(COMPANY.heroDescription)}</p>

        <div class="hero-cta-row">
          <a href="/industries.html" class="btn btn-primary">
            Explore Our Businesses <span class="btn-arrow" aria-hidden="true">→</span>
          </a>
          <a href="/contact.html" class="btn btn-secondary">Contact Our Team</a>
        </div>

        <div class="metric-ribbon">
          <div class="metric-pill">
            <p class="metric-val">Dec 2020</p>
            <p class="metric-lbl">Incorporated</p>
          </div>
          <div class="metric-pill">
            <p class="metric-val">12</p>
            <p class="metric-lbl">Main Categories</p>
          </div>
          <div class="metric-pill">
            <p class="metric-val">${totalSubcategories}</p>
            <p class="metric-lbl">Services</p>
          </div>
          <div class="metric-pill">
            <p class="metric-val">TN · India</p>
            <p class="metric-lbl">Udumalpet HQ</p>
          </div>
        </div>
      </div>

      <div style="position:relative;">
        <div class="hero-logo-stage">
          <div class="hero-logo-frame">
            <img src="/assets/images/scavex-emblem.jpg" alt="Scavex Ventures India Private Limited Official Emblem" fetchpriority="high" width="520" height="520">
          </div>
          <div class="hero-logo-footer">
            <span>SCAVEX VENTURES INDIA PRIVATE LIMITED</span>
            <span style="color:var(--scavex-green-accessible);font-weight:700;">Est. Dec 2020</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 04. ABOUT SCAVEX -->
  <section class="section" style="background:#ffffff;">
    <div class="container">
      ${renderArchHead({
  title: "About Scavex Ventures",
  actionHref: "/about.html",
})}

      <div class="about-showcase-card reveal">
        <div class="split-grid" style="align-items:center;">
          <div>
            <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Incorporated ${esc(COMPANY.incorporationDate)}</span>
            <h3 style="margin-top:14px;font-family:var(--font-display);font-size:clamp(1.55rem,2.8vw,2.1rem);font-weight:800;color:var(--ink-primary);line-height:1.18;">
              SCAVEX VENTURES <span class="text-brand-gradient">INDIA PVT LTD</span>
            </h3>
            <p style="margin-top:14px;font-size:0.96rem;color:var(--ink-body);line-height:1.7;">
              Founded by Managing Director <strong>${esc(COMPANY.founder.name)}</strong>, ${esc(COMPANY.name)} unites Mechanical Engineering and Naval Architecture expertise, Owner's Representative maritime heritage on <em>Sindhu Sadhana</em> (IMO 9608855), Vedic astrology guidance, and diversified consulting and trading divisions.
            </p>
            <div class="about-pillars-mini">
              <span class="about-mini-chip"><span class="eyebrow-dot"></span>Naval Architecture &amp; Astrology</span>
              <span class="about-mini-chip"><span class="eyebrow-dot"></span>IMO 9608855 Experience</span>
              <span class="about-mini-chip"><span class="eyebrow-dot"></span>12 Integrated Sectors</span>
            </div>
            <div style="margin-top:22px;display:flex;flex-wrap:wrap;align-items:center;gap:12px;">
              <a href="/about.html" class="about-logo-btn">
                <span class="about-logo-btn-icon">
                  <img src="/assets/images/scavex-icon.png" alt="" width="24" height="24">
                </span>
                <span>Read More About Scavex →</span>
              </a>
              <a href="/industries.html" class="btn btn-mint btn-sm">Our Services</a>
            </div>
          </div>

          <div class="media-frame">
            <div class="media-frame-inner">
              <img src="/assets/images/about-corporate.jpg" alt="Modern glass corporate campus representing Scavex Ventures India Private Limited" loading="lazy">
              <span class="collage-caption">
                <span>Udumalpet Headquarters · Tamil Nadu</span>
                <span style="color:var(--scavex-green-accessible);">Est. Dec 2020</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 05. WHAT WE OFFER (Interactive Directory) -->
  <section class="section section-surface">
    <div class="container">
      ${renderArchHead({
  title: "What We Offer",
  actionHref: "/industries.html",
})}

      ${renderExplorerSection(true)}
    </div>
  </section>

  <!-- 06. HOW WE WORK WITH YOU -->
  <section class="section" style="background:#ffffff;">
    <div class="container">
      ${renderCenterHead({
  title: "How We Work With You",
})}

      <div id="process-stage-root" class="process-stage-shell reveal">
        <div class="process-rail" role="tablist" aria-label="Scavex 4-Stage Process">
          <button type="button" class="process-step-btn" role="tab" data-process-step="0" aria-selected="true">
            <span class="process-step-num">01</span>
            <span>
              <span class="process-step-label">Understand</span>
              <span class="process-step-mini">Discovery &amp; compliance scope</span>
            </span>
          </button>
          <button type="button" class="process-step-btn" role="tab" data-process-step="1" aria-selected="false">
            <span class="process-step-num">02</span>
            <span>
              <span class="process-step-label">Strategise</span>
              <span class="process-step-mini">Architecture &amp; roadmap design</span>
            </span>
          </button>
          <button type="button" class="process-step-btn" role="tab" data-process-step="2" aria-selected="false">
            <span class="process-step-num">03</span>
            <span>
              <span class="process-step-label">Coordinate</span>
              <span class="process-step-mini">Cross-sector mobilisation</span>
            </span>
          </button>
          <button type="button" class="process-step-btn" role="tab" data-process-step="3" aria-selected="false">
            <span class="process-step-num">04</span>
            <span>
              <span class="process-step-label">Execute</span>
              <span class="process-step-mini">Delivery &amp; sustainable growth</span>
            </span>
          </button>
        </div>

        <div class="process-blueprint-card" aria-live="polite">
          <div>
            <div class="process-blueprint-top">
              <span id="proc-kicker" class="eyebrow-pill">Stage 01 · Discovery &amp; Compliance Mapping</span>
              <div style="display:flex;gap:6px;">
                <button type="button" id="proc-prev-btn" class="btn btn-secondary btn-sm" aria-label="Previous stage">← Prev</button>
                <button type="button" id="proc-next-btn" class="btn btn-mint btn-sm" aria-label="Next stage">Next →</button>
              </div>
            </div>

            <h3 id="proc-title" style="margin-top:16px;font-family:var(--font-display);font-size:clamp(1.45rem,2.4vw,1.95rem);font-weight:800;color:var(--ink-primary);">
              01 — Understand
            </h3>
            <p id="proc-summary" style="margin-top:10px;font-size:0.98rem;color:var(--ink-body);line-height:1.68;"></p>

            <div class="process-progress-track" aria-hidden="true">
              <div id="proc-progress-fill" class="process-progress-fill" style="width:25%;"></div>
            </div>

            <div id="proc-deliverables" class="process-deliverables"></div>
          </div>

          <div style="margin-top:22px;padding-top:16px;border-top:1px solid #dce9df;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <p style="font-size:0.7rem;font-weight:800;text-transform:uppercase;letter-spacing:0.1em;color:var(--scavex-green-accessible);">Key Stage Outcome</p>
              <p id="proc-outcome" style="font-size:0.9rem;font-weight:700;color:var(--ink-primary);margin-top:2px;"></p>
            </div>
            <a href="/contact.html" class="btn btn-primary btn-sm">Start Stage 01 →</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 07. WHY CHOOSE SCAVEX? -->
  <section class="section section-slate">
    <div class="container">
      ${renderBracketHead({
  title: "Why Choose Scavex?",
  href: "/about.html",
  icon: "sparkles",
})}

      <div class="about-showcase-card reveal" style="margin-bottom:26px;">
        <div class="split-grid" style="align-items:center;gap:28px;">
          <div>
            <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Celebrating Our Client Achievements</span>
            <h3 style="margin-top:12px;font-family:var(--font-display);font-size:clamp(1.35rem,2.4vw,1.8rem);font-weight:800;color:var(--ink-primary);line-height:1.2;">
              Celebrating Our Client Achievements
            </h3>
            <p style="margin-top:10px;font-size:0.96rem;color:var(--ink-body);line-height:1.7;">
              With over 100 satisfied clients, 25 successful projects, and 12 prestigious awards, Scavex Ventures India Pvt Ltd has consistently delivered innovative and high-quality services, empowering clients to achieve their goals and turn their visions into reality through unwavering commitment to excellence.
            </p>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;">
            <div class="metric-pill" style="padding:18px 12px;">
              <p class="metric-val" style="font-size:clamp(1.5rem,2.6vw,2rem);">10</p>
              <p class="metric-lbl" style="font-size:0.78rem;margin-top:4px;">Years of Experience</p>
            </div>
            <div class="metric-pill" style="padding:18px 12px;">
              <p class="metric-val" style="font-size:clamp(1.5rem,2.6vw,2rem);">150+</p>
              <p class="metric-lbl" style="font-size:0.78rem;margin-top:4px;">Happy Clients</p>
            </div>
            <div class="metric-pill" style="padding:18px 12px;">
              <p class="metric-val" style="font-size:clamp(1.5rem,2.6vw,2rem);">65</p>
              <p class="metric-lbl" style="font-size:0.78rem;margin-top:4px;">Projects</p>
            </div>
          </div>
        </div>
      </div>

      <div class="why-hub-banner reveal">
        <div class="why-hub-copy">
          <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Visual Group Architecture</span>
          <h3>How One Company Coordinates Twelve Distinct Industries</h3>
          <p>Scavex connects corporate advisory, technical engineering, cinema production, spiritual platforms, industrial B2B trade, and community initiatives under one transparent governance structure.</p>
        </div>
        <div class="why-hub-svg-wrap">
          <svg viewBox="0 0 540 210" class="why-hub-svg" role="img" aria-label="Scavex 12-Division Unified Architecture Diagram">
            <circle cx="270" cy="105" r="88" fill="none" stroke="#d5e7da" stroke-width="1.2" stroke-dasharray="4 4"/>
            <circle cx="270" cy="105" r="54" fill="#f6fbf7" stroke="#027a15" stroke-width="1.8"/>
            <line x1="270" y1="105" x2="96" y2="48" stroke="#1b9c85" stroke-width="1.6" stroke-dasharray="4 3" class="viz-line-draw"/>
            <line x1="270" y1="105" x2="444" y2="48" stroke="#027a15" stroke-width="1.6" stroke-dasharray="4 3" class="viz-line-draw"/>
            <line x1="270" y1="105" x2="96" y2="162" stroke="#0369a1" stroke-width="1.6" stroke-dasharray="4 3" class="viz-line-draw"/>
            <line x1="270" y1="105" x2="444" y2="162" stroke="#9a7102" stroke-width="1.6" stroke-dasharray="4 3" class="viz-line-draw"/>
            <g>
              <rect x="20" y="24" width="144" height="46" rx="11" fill="#ffffff" stroke="#cde3d3" stroke-width="1.4"/>
              <text x="92" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Consulting &amp; Policy</text>
              <text x="92" y="60" text-anchor="middle" font-size="9.5" font-weight="700" fill="#027a15">Strategy · Lawful Affairs</text>
            </g>
            <g>
              <rect x="376" y="24" width="144" height="46" rx="11" fill="#ffffff" stroke="#cde3d3" stroke-width="1.4"/>
              <text x="448" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Cinema &amp; Digital Tech</text>
              <text x="448" y="60" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e7490">Media · AI &amp; Blockchain</text>
            </g>
            <g>
              <rect x="20" y="138" width="144" height="46" rx="11" fill="#ffffff" stroke="#c8dfee" stroke-width="1.4"/>
              <text x="92" y="159" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Maritime &amp; Trade</text>
              <text x="92" y="174" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">Ships · Industry · Infra</text>
            </g>
            <g>
              <rect x="376" y="138" width="144" height="46" rx="11" fill="#fffdf6" stroke="#eadcb6" stroke-width="1.4"/>
              <text x="448" y="159" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Astrology &amp; Social</text>
              <text x="448" y="174" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9a7102">Josiyar.in · Uplift Trust</text>
            </g>
            <text x="270" y="101" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">SCAVEX</text>
            <text x="270" y="117" text-anchor="middle" font-size="9" font-weight="800" fill="#027a15">12 DIVISIONS</text>
          </svg>
        </div>
      </div>

      <div class="why-advantage-grid">
        ${[
    {
      num: "01",
      tag: "One Group",
      ratio: 96,
      title: "Twelve Sector Divisions Under One Roof",
      desc: "Instead of hiring separate uncoordinated vendors, work with one organised company covering consulting, maritime engineering, cinema, industrial trading, digital tech, and wellness.",
      linkText: "Explore 12 Divisions",
      href: "/industries.html",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>`,
    },
    {
      num: "02",
      tag: "Real Lineage",
      ratio: 92,
      title: "Engineering & Advisory Roots",
      desc: "Backed by formal Mechanical Engineering, Naval Architecture training, Vik-Sandvik / Wartsila design work, and real vessel supervision on RV Sindhu Sadhana.",
      linkText: "See Founder Lineage",
      href: "/founder.html",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/></svg>`,
    },
    {
      num: "03",
      tag: "Simple English",
      ratio: 88,
      title: "Clear Actionable Business Plans",
      desc: "Every mandate—whether launching a brand, importing machinery, or planning civil infrastructure—is broken down into practical steps and milestones anyone can follow.",
      linkText: "Business Consulting",
      href: "/businesses/corporate-consulting.html",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
    },
    {
      num: "04",
      tag: "Technical Sync",
      ratio: 90,
      title: "Global OEM & Regulatory Coordination",
      desc: "Hands-on coordination with classification societies like IRS and DNV, international equipment OEMs, production floors, and institutional stakeholders.",
      linkText: "Maritime & Trade",
      href: "/businesses/maritime-engineering.html",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    },
    {
      num: "05",
      tag: "Culture & Media",
      ratio: 86,
      title: "Trusted Traditional & Creative Guidance",
      desc: "Home to authentic Vedic astrology leadership through Josiyar.in alongside cinema production, story development, live events, and cultural outreach.",
      linkText: "Astrology & Media",
      href: "/businesses/astrology-spirituality.html",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>`,
    },
    {
      num: "06",
      tag: "Integrity",
      ratio: 100,
      title: "Transparent Legal & Licensing Boundaries",
      desc: "Clear ethical distinction between general business consulting, B2B trading, and specialised activities requiring statutory licences or institutional registrations.",
      linkText: "Read Compliance Policy",
      href: "/disclaimer.html",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    },
  ]
    .map(
      (item) => `
          <article class="why-adv-card reveal">
            <div class="why-adv-head">
              <span class="why-adv-icon" aria-hidden="true">${item.icon}</span>
              <span class="why-adv-tag">${item.num} · ${item.tag}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
            <div class="why-adv-meter" aria-hidden="true"><span style="width:${item.ratio}%"></span></div>
            <a href="${item.href}" class="why-adv-link">${item.linkText} →</a>
          </article>`
    )
    .join("")}
      </div>
    </div>
  </section>

  <!-- 08B. FOUNDER & MANAGING DIRECTOR SPOTLIGHT -->
  <section class="section" style="background:#ffffff;">
    <div class="container">
      ${renderArchHead({
      title: "Founder & Managing Director",
      actionHref: "/founder.html",
      icon: "briefcase",
    })}

      <div class="founder-exec-card reveal">
        <div class="founder-exec-grid">
          <div class="founder-exec-media">
            <div class="founder-exec-portrait-box">
              <img class="founder-exec-img" src="/assets/images/founder-senthilbalaji.jpg" alt="Mr. P. SenthilBalaji, Founder, Managing Director and Vedic Astrologer of Scavex Ventures India Private Limited" loading="lazy">
            </div>
            <div class="founder-exec-nameplate">
              <strong>${esc(COMPANY.founder.name)}</strong>
              <span>Founder &amp; Managing Director</span>
              <small>Naval Architect · Renowned Vedic Astrologer</small>
            </div>
          </div>

          <div class="founder-exec-content">
            <div class="founder-role-pills">
              <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Engineering &amp; Corporate Leadership</span>
              <span class="eyebrow-pill is-gold">Vedic Astrologer · Josiyar.in</span>
            </div>
            <h3 class="founder-home-title">
              Where Naval Architecture Precision Meets Authentic Astrological Wisdom
            </h3>
            <p class="founder-home-copy">
              Trained in Mechanical Engineering and Shipbuilding &amp; Naval Architecture, <strong>${esc(COMPANY.founder.name)}</strong> began his career at Vik-Sandvik (Wartsila) and served as Owner’s Representative for the Government of India research vessel <em>Sindhu Sadhana</em> (IMO 9608855). Alongside industrial leadership, he is an accomplished and respected <strong>Vedic Astrologer</strong> guiding individuals, families, and entrepreneurs through thoughtful horoscope analysis, numerology, prashanam, and Vasthu insights.
            </p>

            <div class="founder-quad-grid">
              <div class="founder-quad-item">
                <span class="founder-fact-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>
                </span>
                <div>
                  <small>Vedic Astrologer</small>
                  <strong>Horoscope, Prashanam &amp; Josiyar.in</strong>
                </div>
              </div>
              <div class="founder-quad-item">
                <span class="founder-fact-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                </span>
                <div>
                  <small>Academic Root</small>
                  <strong>Mechanical &amp; Naval Architecture</strong>
                </div>
              </div>
              <div class="founder-quad-item">
                <span class="founder-fact-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/></svg>
                </span>
                <div>
                  <small>Ship Design &amp; Vessel</small>
                  <strong>Vik-Sandvik · RV Sindhu Sadhana</strong>
                </div>
              </div>
              <div class="founder-quad-item">
                <span class="founder-fact-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/></svg>
                </span>
                <div>
                  <small>Scavex Ventures</small>
                  <strong>Incorporated Dec 16, 2020</strong>
                </div>
              </div>
            </div>

            <div class="founder-home-actions">
              <a href="/founder.html" class="btn btn-primary btn-sm">Read Full Founder Profile →</a>
              <a href="/businesses/vedic-astrology.html" class="btn btn-gold btn-sm">Astrology &amp; Josiyar.in Services</a>
              <a href="/about.html" class="btn btn-secondary btn-sm">Company Profile</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 09. OUR INITIATIVES & BRANDS -->
  <section class="section section-surface">
    <div class="container">
      ${renderArchHead({
      title: "Our Initiatives & Brands",
      actionHref: "/initiatives.html",
    })}

      <div class="split-grid" style="align-items:stretch;">
        <article class="info-panel reveal" style="display:flex;flex-direction:column;justify-content:space-between;border-color:#cde3d3;">
          <div>
            <div class="initiative-banner">
              <img src="/assets/images/divisions/social.jpg" alt="Scavex Uplift India Foundation social and entrepreneurship outreach" loading="lazy">
            </div>
            <span class="eyebrow-pill">Social &amp; Institutional Initiative</span>
            <h3 style="margin-top:14px;font-family:var(--font-display);font-size:1.45rem;font-weight:700;">Scavex Uplift India Foundation</h3>
            <p style="margin-top:10px;color:var(--ink-body);font-size:0.95rem;">
              Dedicated to entrepreneurship development, social welfare outreach, community programmes, and awareness/facilitation for eligible state and central government schemes.
            </p>
            <div class="disclaimer-box" style="margin-top:16px;font-size:0.8rem;">
              Operates distinctly from Scavex commercial divisions. Not a government body and does not guarantee approvals or scheme disbursements.
            </div>
          </div>
          <div style="margin-top:22px;">
            <a href="/businesses/scavex-uplift-india-foundation.html" class="btn btn-primary btn-sm">Explore Foundation Details →</a>
          </div>
        </article>

        <article class="info-panel section-gold reveal" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="initiative-banner">
              <img src="/assets/images/divisions/spirituality.jpg" alt="Josiyar.in traditional astrology and spiritual services" loading="lazy">
            </div>
            <span class="eyebrow-pill is-gold">Astrology &amp; Spiritual Services</span>
            <h3 style="margin-top:14px;font-family:var(--font-display);font-size:1.45rem;font-weight:700;">Josiyar.in</h3>
            <p style="margin-top:10px;color:var(--ink-body);font-size:0.95rem;">
              A brand, website, and mobile application operated under Scavex Ventures India Private Limited, offering Vedic astrology consultations, horoscope services, and traditional guidance subject to applicable laws.
            </p>
            <div class="disclaimer-box is-amber" style="margin-top:16px;font-size:0.8rem;">
              Traditional cultural and spiritual services provided separately from corporate consulting or regulated advisory.
            </div>
          </div>
          <div style="margin-top:22px;display:flex;flex-wrap:wrap;gap:10px;">
            <a href="https://josiyar.in/" target="_blank" rel="noopener noreferrer" class="btn btn-dark-ink btn-sm">Visit Josiyar.in ↗</a>
            <a href="/businesses/josiyar-in-platform.html" class="btn btn-secondary btn-sm">View Platform Details</a>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- 10. CONTACT PAVILION CTA -->
  <section class="section" style="background:#ffffff;">
    <div class="container">
      ${renderCenterHead({
      kicker: "Corporate Contact Desk",
      title: "Have a Business Opportunity in Mind?",
      subtitle: "Connect with Scavex Ventures India Private Limited directly via our categorised enquiry form, official email, or phone.",
    })}

      <div class="about-showcase-card reveal">
        <div class="split-grid" style="align-items:center;">
          <div>
            <h3 style="font-family:var(--font-display);font-size:clamp(1.4rem,2.5vw,1.9rem);font-weight:800;color:var(--ink-primary);">
              Start a Structured Conversation
            </h3>
            <p style="margin-top:10px;color:var(--ink-body);font-size:0.95rem;">
              Choose your business category on our contact form so the right team receives your proposal immediately.
            </p>
            <div style="margin-top:22px;display:flex;flex-wrap:wrap;gap:12px;">
              <a href="/contact.html" class="btn btn-primary">Open Enquiry Form →</a>
              <a href="/industries.html" class="btn btn-secondary">Explore All Categories</a>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:12px;">
            <div class="contact-capsule">
              <div>
                <p style="font-size:0.7rem;font-weight:800;text-transform:uppercase;color:var(--ink-muted);">Official Email</p>
                <p style="font-weight:700;color:var(--ink-primary);">contact@scavex.in · support@scavex.in</p>
              </div>
              <a href="mailto:contact@scavex.in" class="btn btn-mint btn-sm">Email Desk</a>
            </div>
            <div class="contact-capsule">
              <div>
                <p style="font-size:0.7rem;font-weight:800;text-transform:uppercase;color:var(--ink-muted);">Direct Phone</p>
                <p style="font-weight:700;color:var(--ink-primary);">${esc(COMPANY.phone)}</p>
              </div>
              <a href="${esc(COMPANY.phoneHref)}" class="btn btn-mint btn-sm">Call Now</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>`;

fs.writeFileSync(
  path.join(ROOT, "index.html"),
  renderDocument({
    title: `${COMPANY.name} | Diversified Business Group`,
    description: COMPANY.heroDescription,
    canonicalPath: "/index.html",
    activePath: "/index.html",
    bodyHtml: homeBody,
    includeIntro: true,
    includeCatalogScript: true,
  })
);

function renderThemeStyle(theme) {
  const tv = theme.themeVars;
  return `--div-accent:${tv.accent};--div-soft:${tv.accentSoft};--div-border:${tv.accentBorder};--div-tint:${tv.accentTint};--div-badge:${tv.badgeText};`;
}

function renderSpecialSpotlight(theme) {
  if (theme.heritageSpotlight) {
    const hs = theme.heritageSpotlight;
    return `
    <div class="spotlight-banner-card reveal">
      <span class="eyebrow-pill"><span class="eyebrow-dot"></span>${esc(hs.eyebrow)}</span>
      <h3 style="margin-top:12px;font-family:var(--font-display);font-size:1.38rem;font-weight:800;color:var(--ink-primary);">${esc(hs.title)}</h3>
      <div class="activity-grid" style="margin-top:16px;">
        ${hs.points.map((pt) => `<div class="activity-chip"><span class="activity-dot"></span><span>${esc(pt)}</span></div>`).join("")}
      </div>
    </div>`;
  }
  if (theme.brandSpotlight) {
    const bs = theme.brandSpotlight;
    return `
    <div class="spotlight-banner-card section-gold reveal" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px;">
      <div style="max-width:660px;">
        <span class="eyebrow-pill is-gold">${esc(bs.eyebrow)}</span>
        <h3 style="margin-top:10px;font-family:var(--font-display);font-size:1.4rem;font-weight:800;color:var(--ink-primary);">${esc(bs.title)}</h3>
        <p style="margin-top:8px;font-size:0.92rem;color:var(--ink-body);line-height:1.65;">${esc(bs.desc)}</p>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        <a href="${esc(bs.ctaHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-dark-ink btn-sm">${esc(bs.ctaLabel)} ↗</a>
        <a href="${esc(bs.internalHref)}" class="btn btn-secondary btn-sm">Platform Details →</a>
      </div>
    </div>`;
  }
  if (theme.charterBox) {
    const cb = theme.charterBox;
    return `
    <div class="spotlight-banner-card reveal">
      <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Verified Governance Standard</span>
      <h3 style="margin-top:10px;font-family:var(--font-display);font-size:1.25rem;font-weight:800;color:var(--ink-primary);">${esc(cb.title)}</h3>
      <p style="margin-top:8px;font-size:0.92rem;color:var(--ink-body);line-height:1.65;">${esc(cb.body)}</p>
    </div>`;
  }
  return "";
}

function renderCategoryHero(cat, theme, totalCaps) {
  const breadcrumbs = `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li><a href="/index.html">Home</a></li>
        <li aria-hidden="true">›</li>
        <li><a href="/industries.html">Our Services</a></li>
        <li aria-hidden="true">›</li>
        <li aria-current="page">${esc(cat.title)}</li>
      </ol>
    </nav>`;

  const headline = theme.heroHeading || cat.title;
  const subCopy = theme.promoIntro || cat.intro;
  const patternCls = theme.artDirection?.patternClass || "";

  const ctas = `
    <div class="hero-cta-row">
      <a href="/contact.html?category=${encodeURIComponent(cat.slug)}" class="btn btn-primary">Enquire About ${esc(cat.shortTitle)} →</a>
      <a href="/industries.html" class="btn btn-secondary">← All 12 Categories</a>
    </div>`;

  if (theme.heroVariant === "cinema-stage" || theme.heroVariant === "sanctuary") {
    return `
    <section class="div-hero-shell ${patternCls}">
      <div class="container" style="position:relative;z-index:2;">
        <div class="div-hero-center-top">
          <div style="display:flex;justify-content:center;">${breadcrumbs}</div>
          <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Division ${esc(cat.number)} · ${esc(theme.heroLabel)}</span>
          <h1 class="hero-title" style="font-size:clamp(2rem,4vw,3.05rem);">${esc(headline)}</h1>
          <p class="hero-desc" style="margin-inline:auto;max-width:680px;">${esc(subCopy)}</p>
          <div class="hero-cta-row" style="justify-content:center;">
            <a href="/contact.html?category=${encodeURIComponent(cat.slug)}" class="btn btn-primary">Enquire About ${esc(cat.shortTitle)} →</a>
            <a href="/industries.html" class="btn btn-secondary">← All 12 Categories</a>
          </div>
        </div>

        <div class="div-showcase-panorama">
          <div class="div-showcase-panorama-img">
            <img src="${esc(cat.image)}" alt="${esc(cat.imageAlt)}" fetchpriority="high">
            <span class="collage-tag-top">${esc(cat.title)}</span>
          </div>
          <div class="div-showcase-strip">
            ${theme.valuePillars
              .map(
                (p) => `
              <div class="div-showcase-mini">
                <strong>${esc(p.tag)}</strong>
                <p>${esc(p.title)}</p>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>`;
  }

  if (theme.heroVariant === "blueprint") {
    return `
    <section class="div-hero-shell ${patternCls}">
      <div class="container split-grid" style="position:relative;z-index:2;">
        <div>
          ${breadcrumbs}
          <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Division ${esc(cat.number)} · ${esc(theme.heroLabel)}</span>
          <h1 class="hero-title" style="font-size:clamp(1.9rem,3.7vw,2.9rem);">${esc(headline)}</h1>
          <p class="hero-desc">${esc(subCopy)}</p>
          ${ctas}
        </div>
        <div class="div-blueprint-stage">
          <div class="media-frame-inner">
            <img src="${esc(cat.image)}" alt="${esc(cat.imageAlt)}" fetchpriority="high">
            <span class="collage-tag-top">${esc(cat.shortTitle)}</span>
          </div>
          <div class="div-blueprint-spec-bar">
            <div class="div-blueprint-stat">
              <strong>${cat.subcategories.length} Specialist Verticals</strong>
              <span>Dedicated Service Guides</span>
            </div>
            <div class="div-blueprint-stat">
              <strong>${totalCaps} Core Capabilities</strong>
              <span>Structured Execution Scope</span>
            </div>
          </div>
        </div>
      </div>
    </section>`;
  }

  if (theme.heroVariant === "charter") {
    return `
    <section class="div-hero-shell ${patternCls}">
      <div class="container split-grid" style="position:relative;z-index:2;align-items:start;">
        <div>
          ${breadcrumbs}
          <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Division ${esc(cat.number)} · ${esc(theme.heroLabel)}</span>
          <h1 class="hero-title" style="font-size:clamp(1.9rem,3.7vw,2.9rem);">${esc(headline)}</h1>
          <p class="hero-desc">${esc(subCopy)}</p>
          ${ctas}
        </div>
        <div class="div-charter-panel">
          <div class="div-charter-cover">
            <img src="${esc(cat.image)}" alt="${esc(cat.imageAlt)}" fetchpriority="high">
            <span class="collage-tag-top">Quick Jump · ${cat.subcategories.length} Services</span>
          </div>
          <div class="div-charter-quicklist">
            ${cat.subcategories
              .map(
                (s) => `
              <a href="/businesses/${esc(s.slug)}.html" class="div-charter-qitem">
                <span>${esc(s.title)}</span>
                <span style="color:var(--div-badge);">Open →</span>
              </a>`
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>`;
  }

  if (theme.heroVariant === "editorial-split") {
    const subA = cat.subcategories[0];
    return `
    <section class="div-hero-shell ${patternCls}">
      <div class="container split-grid" style="position:relative;z-index:2;">
        <div>
          ${breadcrumbs}
          <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Division ${esc(cat.number)} · ${esc(theme.heroLabel)}</span>
          <h1 class="hero-title" style="font-size:clamp(1.95rem,3.8vw,3rem);">${esc(headline)}</h1>
          <p class="hero-desc">${esc(subCopy)}</p>
          ${ctas}
        </div>
        <div style="display:flex;flex-direction:column;gap:14px;">
          <div class="media-frame">
            <div class="media-frame-inner">
              <img src="${esc(cat.image)}" alt="${esc(cat.imageAlt)}" fetchpriority="high">
              <span class="collage-caption"><span>${esc(cat.title)}</span><span style="color:var(--div-badge);">${cat.subcategories.length} Advisory Arms</span></span>
            </div>
          </div>
          <a href="/businesses/${esc(subA.slug)}.html" class="sub-nav-card" style="padding:13px 16px;">
            <span class="sub-nav-dir">Featured Advisory Practice →</span>
            <strong>${esc(subA.title)}</strong>
          </a>
        </div>
      </div>
    </section>`;
  }

  const subA = cat.subcategories[0];
  const subB = cat.subcategories[1] || cat.subcategories[0];
  return `
  <section class="div-hero-shell ${patternCls}">
    <div class="container split-grid" style="position:relative;z-index:2;">
      <div>
        ${breadcrumbs}
        <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Division ${esc(cat.number)} · ${esc(theme.heroLabel)}</span>
        <h1 class="hero-title" style="font-size:clamp(1.9rem,3.6vw,2.85rem);">${esc(headline)}</h1>
        <p class="hero-desc">${esc(subCopy)}</p>
        ${ctas}
      </div>
      <div class="div-mosaic-grid">
        <div class="div-mosaic-primary">
          <img src="${esc(cat.image)}" alt="${esc(cat.imageAlt)}" fetchpriority="high">
          <span class="collage-caption">
            <span>${esc(cat.shortTitle)} Overview</span>
            <span style="color:var(--div-badge);">${cat.subcategories.length} Verticals · ${totalCaps} Capabilities</span>
          </span>
        </div>
        <a href="/businesses/${esc(subA.slug)}.html" class="div-mosaic-tile">
          <img src="${esc(subA.image)}" alt="${esc(subA.imageAlt)}" loading="eager">
          <span class="collage-caption"><span>${esc(subA.title)}</span><span>→</span></span>
        </a>
        <a href="/businesses/${esc(subB.slug)}.html" class="div-mosaic-tile">
          <img src="${esc(subB.image)}" alt="${esc(subB.imageAlt)}" loading="eager">
          <span class="collage-caption"><span>${esc(subB.title)}</span><span>→</span></span>
        </a>
      </div>
    </div>
  </section>`;
}

const layoutHelpers = {
  renderArchHead,
  renderBracketHead,
  renderCenterHead,
  renderCategoryHero,
  renderSpecialSpotlight,
  allCategories: CATEGORIES,
};

CATEGORIES.forEach((cat, idx) => {
  const theme = CATEGORY_THEMES[cat.slug] || CATEGORY_THEMES["corporate-consulting"];
  const relatedCats = CATEGORIES.filter((c) => c.slug !== cat.slug).slice(idx % 6, (idx % 6) + 3);
  const totalCaps = cat.subcategories.reduce((sum, s) => sum + s.capabilities.length, 0);

  const catHtml = composeCategoryPage({
    cat,
    theme,
    relatedCats,
    totalCaps,
    helpers: layoutHelpers,
  });

  fs.writeFileSync(
    path.join(BUSINESSES_DIR, `${cat.slug}.html`),
    renderDocument({
      title: `${cat.title} | Category ${cat.number} | ${COMPANY.shortName}`,
      description: theme.promoIntro || cat.summary,
      canonicalPath: `/businesses/${cat.slug}.html`,
      activePath: `/businesses/${cat.slug}.html`,
      bodyHtml: catHtml,
    })
  );

  cat.subcategories.forEach((sub, subIdx) => {
    const subJsonLd = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: sub.title,
      serviceType: cat.title,
      description: sub.summary,
      provider: { "@type": "Organization", name: COMPANY.name, url: "https://scavex.in" },
      areaServed: "IN",
    };

    const subHtml = composeSubcategoryPage({
      cat,
      sub,
      subIdx,
      theme,
      helpers: layoutHelpers,
    });

    fs.writeFileSync(
      path.join(BUSINESSES_DIR, `${sub.slug}.html`),
      renderDocument({
        title: `${sub.title} | ${cat.shortTitle} | ${COMPANY.shortName}`,
        description: sub.summary,
        canonicalPath: `/businesses/${sub.slug}.html`,
        activePath: `/businesses/${sub.slug}.html`,
        bodyHtml: subHtml,
        jsonLd: subJsonLd,
      })
    );
  });
});

fs.writeFileSync(
  path.join(ROOT, "industries.html"),
  renderDocument({
    title: `What We Offer — Our Services | ${COMPANY.shortName}`,
    description:
      "Search and browse all 12 main business categories and 39 services across Scavex Ventures India Private Limited.",
    canonicalPath: "/industries.html",
    activePath: "/industries.html",
    includeCatalogScript: true,
    bodyHtml: `
    <section class="section section-surface">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href="/index.html">Home</a></li>
            <li aria-hidden="true">›</li>
            <li aria-current="page">What We Offer</li>
          </ol>
        </nav>
        ${renderArchHead({
      index: "01–12",
      kicker: "Our Services",
      title: "What We Offer",
      desc: "Search any capability or select a business division below to inspect every service and open its detailed page.",
      actionLabel: "Enquire Now",
      actionHref: "/contact.html",
    })}
        ${renderExplorerSection(false)}
      </div>
    </section>`,
  })
);

fs.writeFileSync(
  path.join(ROOT, "about.html"),
  renderDocument({
    title: `About Us | Leadership & Heritage | ${COMPANY.shortName}`,
    description:
      "Learn about Scavex Ventures India Private Limited, Founder & Managing Director Mr. P. SenthilBalaji, Mission, Vision, and 12 diversified business categories.",
    canonicalPath: "/about.html",
    activePath: "/about.html",
    bodyHtml: `
    <section class="hero-light-modern">
      <div class="hero-light-bg" aria-hidden="true">
        <div class="hero-light-grid"></div>
      </div>
      <div class="container split-grid" style="position:relative;z-index:2;">
        <div>
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li><a href="/index.html">Home</a></li>
              <li aria-hidden="true">›</li>
              <li aria-current="page">About Us</li>
            </ol>
          </nav>
          <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Corporate Profile</span>
          <h1 class="hero-title" style="font-size:clamp(1.85rem,3.6vw,2.85rem);">Built on Engineering Discipline. Designed for Diversified Enterprise.</h1>
          <p class="hero-desc">
            Incorporated on <strong>${esc(COMPANY.incorporationDate)}</strong>, ${esc(COMPANY.name)} unites structured corporate consulting, maritime engineering coordination, media production, spiritual services, public affairs, industrial trade, digital solutions, agriculture, infrastructure, environment, social upliftment, and wellness.
          </p>
          <div class="hero-cta-row">
            <a href="/industries.html" class="btn btn-primary">Explore 12 Categories →</a>
            <a href="/contact.html" class="btn btn-secondary">Contact Leadership Desk</a>
          </div>
        </div>
        <div class="media-frame">
          <div class="media-frame-inner">
            <img src="/assets/images/about-corporate.jpg" alt="Scavex Ventures corporate headquarters architecture" fetchpriority="high">
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="background:#ffffff;">
      <div class="container">
        ${renderArchHead({
      index: "MD",
      kicker: "Founder & Leadership",
      title: COMPANY.founder.name,
      desc: "Formal Mechanical Engineering and Shipbuilding & Naval Architecture background.",
    })}

        <div class="about-showcase-card" style="padding:clamp(22px,4vw,40px);">
          <div class="founder-split" style="align-items:start;">
            <div>
              <div class="founder-portrait-frame" style="margin-bottom:18px;">
                <img class="founder-portrait-img" src="/assets/images/founder-senthilbalaji.jpg" alt="Mr. P. SenthilBalaji, Founder and Managing Director" loading="lazy">
                <div class="founder-portrait-caption">
                  <strong>${esc(COMPANY.founder.name)}</strong>
                  <span>${esc(COMPANY.founder.role)}</span>
                </div>
              </div>
              <div style="text-align:center;">
                <a href="/founder.html" class="btn btn-primary btn-sm">View Dedicated Founder Profile →</a>
              </div>
            </div>
            <div>
              <span class="eyebrow-pill">${esc(COMPANY.founder.role)}</span>
              <h3 style="margin-top:12px;font-family:var(--font-display);font-size:1.75rem;font-weight:700;">${esc(COMPANY.founder.name)}</h3>
              <p style="font-weight:700;color:var(--scavex-gold-deep);margin-top:4px;">${esc(COMPANY.name)}</p>

              <div class="info-panel" style="margin-top:18px;">
                <p style="font-size:0.75rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:var(--scavex-green-accessible);">Academic Foundation</p>
                <ul style="margin-top:10px;display:flex;flex-direction:column;gap:8px;font-size:0.92rem;list-style:none;padding:0;">
                  ${COMPANY.founder.education.map((e) => `<li class="activity-chip"><span class="activity-dot"></span><span>${esc(e)}</span></li>`).join("")}
                </ul>
              </div>

              <p style="margin-top:20px;font-size:0.75rem;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:var(--ink-muted);">Verified Background &amp; Milestones</p>
              <div style="margin-top:10px;display:flex;flex-direction:column;gap:10px;">
                ${COMPANY.founder.experience.map((exp) => `<div class="info-panel" style="padding:14px 16px;font-size:0.91rem;">${esc(exp)}</div>`).join("")}
              </div>
            </div>
          </div>
        </div>

        <div class="split-grid" style="margin-top:38px;align-items:stretch;">
          <div class="info-panel">
            <span class="eyebrow-pill">Our Mission</span>
            <h3 style="margin-top:12px;font-family:var(--font-display);font-size:1.45rem;font-weight:700;">Empowering Progress Across Sectors</h3>
            <p style="margin-top:10px;color:var(--ink-body);">${esc(COMPANY.mission)}</p>
          </div>
          <div class="info-panel section-gold">
            <span class="eyebrow-pill is-gold">Our Vision</span>
            <h3 style="margin-top:12px;font-family:var(--font-display);font-size:1.45rem;font-weight:700;">Responsible Multi-Industry Growth</h3>
            <p style="margin-top:10px;color:var(--ink-body);">${esc(COMPANY.vision)}</p>
          </div>
        </div>

        <div class="about-footprint-card reveal" style="margin-top:38px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:14px;margin-bottom:20px;">
            <div>
              <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Structured Business Footprint</span>
              <h3 style="margin-top:8px;font-family:var(--font-display);font-size:clamp(1.25rem,2.3vw,1.65rem);font-weight:800;color:var(--ink-primary);">
                How All 12 Divisions &amp; 39 Categories Are Organised
              </h3>
            </div>
            <a href="/industries.html" class="btn btn-primary btn-sm">Open Interactive Explorer →</a>
          </div>
          <div class="about-cluster-bars">
            ${[
              { cluster: "Advisory & Public Affairs", divs: "Divisions 01 & 05", cats: 7, pct: 70, color: "#027a15", href: "/businesses/corporate-consulting.html" },
              { cluster: "Maritime & Industrial Trade", divs: "Divisions 02 & 06", cats: 10, pct: 100, color: "#0369a1", href: "/businesses/maritime-engineering.html" },
              { cluster: "Cinema, Media & Technology", divs: "Divisions 03 & 07", cats: 7, pct: 70, color: "#0e7490", href: "/businesses/cinema-media.html" },
              { cluster: "Agri, Infrastructure & Environment", divs: "Divisions 08, 09 & 10", cats: 6, pct: 60, color: "#15803d", href: "/businesses/agriculture-animal-husbandry.html" },
              { cluster: "Spirituality, Social & Wellness", divs: "Divisions 04, 11 & 12", cats: 9, pct: 90, color: "#9a7102", href: "/businesses/astrology-spirituality.html" },
            ]
              .map(
                (row) => `
              <a href="${row.href}" class="about-cluster-row">
                <div class="about-cluster-meta">
                  <strong>${row.cluster}</strong>
                  <span>${row.divs} · ${row.cats} Categories</span>
                </div>
                <div class="about-cluster-track" aria-hidden="true">
                  <span style="width:${row.pct}%;background:${row.color};"></span>
                </div>
              </a>`
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>`,
  })
);

fs.writeFileSync(
  path.join(ROOT, "initiatives.html"),
  renderDocument({
    title: `Initiatives & Related Brands | ${COMPANY.shortName}`,
    description:
      "Discover Scavex Uplift India Foundation for social and entrepreneurship programmes and Josiyar.in for astrology and spiritual services.",
    canonicalPath: "/initiatives.html",
    activePath: "/initiatives.html",
    bodyHtml: `
    <section class="section section-surface">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href="/index.html">Home</a></li>
            <li aria-hidden="true">›</li>
            <li aria-current="page">Initiatives &amp; Brands</li>
          </ol>
        </nav>
        ${renderArchHead({
      index: "IN",
      kicker: "Ecosystem Platforms",
      title: "Related Brands & Social Initiatives",
      desc: "Separating community upliftment from commercial divisions while highlighting dedicated service brands under Scavex Ventures India Private Limited.",
    })}

        <div style="display:flex;flex-direction:column;gap:26px;">
          <article class="info-panel split-grid" style="padding:26px;">
            <div class="media-frame-inner" style="border-radius:12px;overflow:hidden;">
              <img src="/assets/images/divisions/social.jpg" alt="Community entrepreneurship training initiative for Scavex Uplift India Foundation">
            </div>
            <div>
              <span class="eyebrow-pill">Social &amp; Institutional Initiative</span>
              <h3 style="margin-top:12px;font-family:var(--font-display);font-size:1.75rem;font-weight:700;">Scavex Uplift India Foundation</h3>
              <p style="margin-top:10px;color:var(--ink-body);">
                Focused on entrepreneurship development, social welfare programmes, community initiatives, and awareness/facilitation for eligible state and central government schemes.
              </p>
              <div class="disclaimer-box" style="margin-top:16px;">
                Operates distinctly from Scavex commercial divisions. Not a government agency and does not guarantee grant or scheme approval.
              </div>
              <div style="margin-top:18px;display:flex;flex-wrap:wrap;gap:10px;">
                <a href="/businesses/scavex-uplift-india-foundation.html" class="btn btn-primary btn-sm">View Initiative Details →</a>
                <a href="/contact.html?category=social-development" class="btn btn-secondary btn-sm">Connect With Desk</a>
              </div>
            </div>
          </article>

          <article class="info-panel section-gold split-grid" style="padding:26px;">
            <div class="media-frame-inner" style="border-radius:12px;overflow:hidden;">
              <img src="/assets/images/divisions/spirituality.jpg" alt="Serene lotus representing Josiyar.in astrology and spiritual services">
            </div>
            <div>
              <span class="eyebrow-pill is-gold">Astrology &amp; Spiritual Services Brand</span>
              <h3 style="margin-top:12px;font-family:var(--font-display);font-size:1.75rem;font-weight:700;">Josiyar.in</h3>
              <p style="margin-top:10px;color:var(--ink-body);">
                A dedicated brand, website, and mobile application operated under Scavex Ventures India Private Limited subject to applicable laws—offering Vedic astrology consultations, horoscope generation, and related spiritual services.
              </p>
              <div style="margin-top:18px;display:flex;flex-wrap:wrap;gap:10px;">
                <a href="https://josiyar.in/" target="_blank" rel="noopener noreferrer" class="btn btn-dark-ink btn-sm">Visit Josiyar.in ↗</a>
                <a href="/businesses/josiyar-in-platform.html" class="btn btn-secondary btn-sm">View Platform Page</a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>`,
  })
);

fs.writeFileSync(
  path.join(ROOT, "contact.html"),
  renderDocument({
    title: `Contact Us | Business Enquiries | ${COMPANY.shortName}`,
    description:
      "Contact Scavex Ventures India Private Limited at Udumalpet, Tamil Nadu or submit an enquiry categorised by business division.",
    canonicalPath: "/contact.html",
    activePath: "/contact.html",
    bodyHtml: `
    <section class="section section-surface">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href="/index.html">Home</a></li>
            <li aria-hidden="true">›</li>
            <li aria-current="page">Contact Us</li>
          </ol>
        </nav>
        ${renderArchHead({
      index: "CD",
      kicker: "Corporate Desk",
      title: "Contact Scavex Ventures",
      desc: "Reach out with your business requirement, partnership proposal, or category-specific enquiry.",
    })}

        <div class="split-grid" style="align-items:start;">
          <div style="display:flex;flex-direction:column;gap:18px;">
            <div class="info-panel">
              <h3 style="font-family:var(--font-display);font-size:1.35rem;font-weight:700;">${esc(COMPANY.name)}</h3>
              <p style="font-size:0.75rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:var(--scavex-green-accessible);margin-top:4px;">Registered Office</p>
              <ul style="margin-top:18px;display:flex;flex-direction:column;gap:14px;font-size:0.94rem;color:var(--ink-body);">
                <li><strong>Address:</strong><br>${esc(COMPANY.address)}</li>
                <li><strong>Phone:</strong><br><a href="${esc(COMPANY.phoneHref)}" style="font-weight:700;color:var(--scavex-green-accessible);">${esc(COMPANY.phone)}</a></li>
                <li><strong>Official Emails:</strong><br>${COMPANY.emails.map((em) => `<a href="mailto:${esc(em)}" style="font-weight:700;color:var(--scavex-green-accessible);">${esc(em)}</a>`).join("<br>")}</li>
                <li><strong>Business Hours:</strong><br>${esc(COMPANY.hours)}</li>
              </ul>
            </div>
            <div class="disclaimer-box">
              Enquiries submitted here are routed according to the selected business category. Please avoid sharing sensitive personal financial credentials in initial web messages.
            </div>
          </div>

          <div class="info-panel" style="padding:clamp(22px,4vw,32px);">
            <h3 style="font-family:var(--font-display);font-size:1.45rem;font-weight:700;">Business Enquiry Form</h3>
            <p style="margin-top:4px;font-size:0.88rem;color:var(--ink-body);">All fields marked with * are required.</p>

            <div id="contact-status-box" tabindex="-1" aria-live="polite" hidden style="margin-top:18px;border:1px solid;border-radius:12px;padding:14px 16px;font-size:0.9rem;outline:none;"></div>

            <form id="scavex-contact-form" novalidate style="margin-top:18px;">
              <div class="visually-hidden" aria-hidden="true">
                <label for="contact-website">Website</label>
                <input id="contact-website" name="website" type="text" tabindex="-1" autocomplete="off">
              </div>

              <div class="scavex-form-group">
                <label class="scavex-label" for="contact-division">Business Category *</label>
                <select id="contact-division" name="division" class="scavex-field" required aria-describedby="err-division">
                  <option value="">Select a business category...</option>
                  ${CATEGORIES.map((c) => `<option value="${esc(c.slug)}">${esc(c.number)} — ${esc(c.title)}</option>`).join("")}
                  <option value="general-corporate">General Corporate / Multi-Division Enquiry</option>
                </select>
                <p id="err-division" class="field-error" hidden></p>
              </div>

              <div class="scavex-form-group">
                <label class="scavex-label" for="contact-subject">Subject *</label>
                <input id="contact-subject" name="subject" type="text" class="scavex-field" required maxlength="200" placeholder="Topic of your enquiry" aria-describedby="err-subject">
                <p id="err-subject" class="field-error" hidden></p>
              </div>

              <div class="scavex-form-group">
                <label class="scavex-label" for="contact-name">Full Name *</label>
                <input id="contact-name" name="name" type="text" class="scavex-field" required autocomplete="name" maxlength="120" placeholder="Your full name" aria-describedby="err-name">
                <p id="err-name" class="field-error" hidden></p>
              </div>

              <div class="scavex-form-group">
                <label class="scavex-label" for="contact-email">Email Address *</label>
                <input id="contact-email" name="email" type="email" class="scavex-field" required autocomplete="email" autocorrect="off" autocapitalize="none" spellcheck="false" maxlength="180" placeholder="you@company.com" aria-describedby="err-email">
                <p id="err-email" class="field-error" hidden></p>
              </div>

              <div class="scavex-form-group">
                <label class="scavex-label" for="contact-phone">Phone Number *</label>
                <input id="contact-phone" name="phone" type="tel" class="scavex-field" required autocomplete="tel" inputmode="tel" maxlength="20" placeholder="+91 98765 43210" aria-describedby="err-phone">
                <p id="err-phone" class="field-error" hidden></p>
              </div>

              <div class="scavex-form-group">
                <label class="scavex-label" for="contact-message">Message *</label>
                <textarea id="contact-message" name="message" class="scavex-field" rows="5" required maxlength="3000" placeholder="Describe your requirement or collaboration proposal..." aria-describedby="err-message"></textarea>
                <p id="err-message" class="field-error" hidden></p>
              </div>

              <button type="submit" id="contact-submit-btn" class="btn btn-primary" style="width:100%;">Submit Business Enquiry</button>
            </form>
          </div>
        </div>
      </div>
    </section>`,
  })
);

fs.writeFileSync(
  path.join(ROOT, "privacy-policy.html"),
  renderDocument({
    title: `Privacy Policy | ${COMPANY.shortName}`,
    description: "Privacy Policy for Scavex Ventures India Private Limited.",
    canonicalPath: "/privacy-policy.html",
    activePath: "/privacy-policy.html",
    bodyHtml: `
    <section class="section" style="background:#ffffff;">
      <div class="container-narrow">
        <nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="/index.html">Home</a></li><li aria-hidden="true">›</li><li aria-current="page">Privacy Policy</li></ol></nav>
        ${renderArchHead({ index: "PP", kicker: "Legal", title: "Privacy Policy" })}
        <div class="info-panel" style="display:flex;flex-direction:column;gap:16px;color:var(--ink-body);">
          <p><strong>1. Information Collected:</strong> Contact details voluntarily submitted through our Business Enquiry Form (name, email, phone, selected division, subject, and message) are collected solely to respond to your business enquiry.</p>
          <p><strong>2. Usage &amp; Confidentiality:</strong> Submitted enquiries are routed internally to the selected Scavex Ventures India Private Limited business division and are not sold or rented to third parties.</p>
          <p><strong>3. Session Storage:</strong> Browser session storage is used strictly to remember whether the opening company logo intro has been displayed in your active session.</p>
          <p><strong>4. Contact:</strong> Requests regarding stored correspondence may be directed to <a href="mailto:support@scavex.in" style="color:var(--scavex-green-accessible);font-weight:700;">support@scavex.in</a> or ${esc(COMPANY.address)}.</p>
        </div>
      </div>
    </section>`,
  })
);

fs.writeFileSync(
  path.join(ROOT, "terms.html"),
  renderDocument({
    title: `Terms & Conditions | ${COMPANY.shortName}`,
    description: "Terms and Conditions governing use of the Scavex Ventures India Private Limited website.",
    canonicalPath: "/terms.html",
    activePath: "/terms.html",
    bodyHtml: `
    <section class="section" style="background:#ffffff;">
      <div class="container-narrow">
        <nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="/index.html">Home</a></li><li aria-hidden="true">›</li><li aria-current="page">Terms &amp; Conditions</li></ol></nav>
        ${renderArchHead({ index: "TC", kicker: "Legal", title: "Terms & Conditions" })}
        <div class="info-panel" style="display:flex;flex-direction:column;gap:16px;color:var(--ink-body);">
          <p><strong>1. Informational Scope:</strong> This website describes the corporate structure, business categories, and capabilities of ${esc(COMPANY.name)}. Content here does not constitute a binding commercial offer or regulated financial solicitation.</p>
          <p><strong>2. Brand &amp; Intellectual Property:</strong> The Scavex® name, logo, and site assets belong exclusively to ${esc(COMPANY.name)}.</p>
          <p><strong>3. Formal Engagements &amp; Governing Law:</strong> All commercial contracts remain governed by signed written agreements and applicable laws of India.</p>
        </div>
      </div>
    </section>`,
  })
);

fs.writeFileSync(
  path.join(ROOT, "disclaimer.html"),
  renderDocument({
    title: `Legal & Regulatory Disclaimers | ${COMPANY.shortName}`,
    description: "Sector-specific legal and regulatory disclaimers across all 12 Scavex business categories.",
    canonicalPath: "/disclaimer.html",
    activePath: "/disclaimer.html",
    bodyHtml: `
    <section class="section" style="background:#ffffff;">
      <div class="container-narrow">
        <nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="/index.html">Home</a></li><li aria-hidden="true">›</li><li aria-current="page">Legal Disclaimer</li></ol></nav>
        ${renderArchHead({ index: "LD", kicker: "Compliance", title: "General & Sector Disclaimers" })}
        <div class="disclaimer-box" style="margin-bottom:22px;background:var(--bg-mint);border-color:#cde3d3;">
          <strong>General Distinction:</strong> ${esc(COMPANY.generalDisclaimer)}
        </div>
        <div style="display:flex;flex-direction:column;gap:14px;">
          ${CATEGORIES.map(
      (c) => `
            <div class="disclaimer-box">
              <p style="font-weight:700;color:var(--ink-primary);">Category ${esc(c.number)}: ${esc(c.title)}</p>
              <p style="margin-top:6px;">${esc(c.disclaimer)}</p>
            </div>`
    ).join("")}
        </div>
      </div>
    </section>`,
  })
);

const founderJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: COMPANY.founder.name,
  jobTitle: COMPANY.founder.role,
  worksFor: { "@type": "Organization", name: COMPANY.name, url: "https://scavex.in" },
  url: "https://scavex.in/founder.html",
  image: "https://scavex.in/assets/images/founder-senthilbalaji.jpg",
};

fs.writeFileSync(
  path.join(ROOT, "founder.html"),
  renderDocument({
    title: `${COMPANY.founder.name} | Founder, Managing Director & Vedic Astrologer | ${COMPANY.shortName}`,
    description:
      "Official profile of Mr. P. SenthilBalaji — Founder & Managing Director of Scavex Ventures India Private Limited, Mechanical Engineer & Naval Architect (Vik-Sandvik / Wartsila), and Accomplished Vedic Astrologer leading Josiyar.in.",
    canonicalPath: "/founder.html",
    activePath: "/founder.html",
    jsonLd: founderJsonLd,
    bodyHtml: `
    <section class="hero-light-modern founder-page-hero">
      <div class="hero-light-bg" aria-hidden="true">
        <div class="hero-light-grid"></div>
      </div>
      <div class="container founder-exec-grid" style="position:relative;z-index:2;">
        <div class="founder-exec-media">
          <div class="founder-exec-portrait-box">
            <img class="founder-exec-img" src="/assets/images/founder-senthilbalaji.jpg" alt="Mr. P. SenthilBalaji, Founder, Managing Director and Vedic Astrologer of Scavex Ventures India Private Limited" fetchpriority="high">
          </div>
          <div class="founder-exec-nameplate">
            <strong>${esc(COMPANY.founder.name)}</strong>
            <span>Founder &amp; Managing Director</span>
            <small>Naval Architect · Accomplished Vedic Astrologer</small>
          </div>
        </div>

        <div class="founder-exec-content">
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li><a href="/index.html">Home</a></li>
              <li aria-hidden="true">›</li>
              <li><a href="/about.html">About Us</a></li>
              <li aria-hidden="true">›</li>
              <li aria-current="page">Founder &amp; Managing Director</li>
            </ol>
          </nav>
          <div class="founder-role-pills">
            <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Executive Profile</span>
            <span class="eyebrow-pill is-gold">Practising Vedic Astrologer · Josiyar.in</span>
          </div>
          <h1 class="hero-title">${esc(COMPANY.founder.name)}</h1>
          <p class="hero-subtitle-accent">${esc(COMPANY.founder.role)} — ${esc(COMPANY.name)}</p>
          <p class="hero-desc">
            Combining formal Mechanical Engineering and Shipbuilding &amp; Naval Architecture training with deep traditional expertise as an <strong>accomplished Vedic Astrologer</strong>, Mr. P. SenthilBalaji guides both Scavex Ventures’ analytical industrial divisions and its respected spiritual advisory platform, Josiyar.in.
          </p>

          <div class="founder-quad-grid">
            <div class="founder-quad-item">
              <span class="founder-fact-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>
              </span>
              <div>
                <small>Vedic Astrology Practice</small>
                <strong>Horoscope, Numerology &amp; Vasthu</strong>
              </div>
            </div>
            <div class="founder-quad-item">
              <span class="founder-fact-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              </span>
              <div>
                <small>Engineering Base</small>
                <strong>Mechanical &amp; Naval Engg.</strong>
              </div>
            </div>
            <div class="founder-quad-item">
              <span class="founder-fact-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/></svg>
              </span>
              <div>
                <small>Ship Design &amp; Vessel</small>
                <strong>Vik-Sandvik · RV Sindhu Sadhana</strong>
              </div>
            </div>
            <div class="founder-quad-item">
              <span class="founder-fact-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/></svg>
              </span>
              <div>
                <small>Group Founded</small>
                <strong>Dec 16, 2020 · Tamil Nadu</strong>
              </div>
            </div>
          </div>

          <div class="founder-home-actions">
            <a href="/businesses/vedic-astrology.html" class="btn btn-gold">Consult on Astrology &amp; Vasthu →</a>
            <a href="/industries.html" class="btn btn-primary">Explore 12 Divisions</a>
            <a href="/contact.html?category=general-corporate" class="btn btn-secondary">Contact Desk</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="background:#ffffff;">
      <div class="container">
        ${renderArchHead({
      title: "Engineering Precision & Astrological Wisdom",
      actionHref: "/businesses/vedic-astrology.html",
      icon: "sparkles",
    })}

        <div class="founder-dual-pillars reveal">
          <article class="founder-pillar-card">
            <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Maritime &amp; Industrial Discipline</span>
            <h3>Naval Architecture &amp; Corporate Structuring</h3>
            <p>
              Drawing upon his Mechanical Engineering graduation, Shipbuilding &amp; Naval Architecture training, ship design tenure at Vik-Sandvik (Wartsila), and Owner’s Representative service for the Government of India research vessel <em>Sindhu Sadhana</em> (IMO 9608855), Mr. P. SenthilBalaji brings disciplined engineering precision to consulting, construction, trading, and maritime supervision.
            </p>
          </article>
          <article class="founder-pillar-card is-gold-pillar">
            <span class="eyebrow-pill is-gold">Vedic Astrology &amp; Cultural Guidance</span>
            <h3>Accomplished Astrologer &amp; Josiyar.in Steward</h3>
            <p>
              Deeply versed in classical Vedic astrology, birth-chart horoscope interpretation, numerology, palmistry, prashanam, and Vasthu Shastra, Mr. P. SenthilBalaji is known for thoughtful, compassionate, and clear consultations that help individuals and decision-makers find calm clarity—supported digitally through <strong>Josiyar.in</strong>.
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="section section-slate">
      <div class="container">
        ${renderArchHead({
      title: "Verified Career & Leadership Milestones",
      actionHref: "/about.html",
      icon: "briefcase",
    })}

        <div class="founder-timeline-grid reveal">
          <article class="founder-milestone-card">
            <span class="founder-milestone-num">01 · Academic Foundation</span>
            <h3>Mechanical Engineering &amp; Naval Architecture</h3>
            <p>
              Graduated in Mechanical Engineering and completed specialised Shipbuilding &amp; Naval Architecture training, establishing the technical rigour behind Scavex’s engineering divisions.
            </p>
          </article>

          <article class="founder-milestone-card">
            <span class="founder-milestone-num">02 · Ship Design &amp; Vessel Delivery</span>
            <h3>Vik-Sandvik &amp; RV Sindhu Sadhana</h3>
            <p>
              Performed as Design Engineer at Vik-Sandvik Ship Design Consultant (Wartsila), and served as Owner’s Representative for the Government of India (NIO Goa) research vessel <em>Sindhu Sadhana</em> (IMO 9608855).
            </p>
          </article>

          <article class="founder-milestone-card">
            <span class="founder-milestone-num">03 · Astrology &amp; Multi-Sector Practice</span>
            <h3>Vedic Astrologer &amp; CRM Business Solution (2017)</h3>
            <p>
              Combined active Vedic astrology, horoscope, and Vasthu advisory with entrepreneurial delivery across Spirituality, Politics, Cinema, and Sports through CRM Business Solution &amp; Traders founded in 2017.
            </p>
          </article>

          <article class="founder-milestone-card">
            <span class="founder-milestone-num">04 · Enterprise Platform (2020–Present)</span>
            <h3>Scavex Ventures India Pvt Ltd &amp; Josiyar.in</h3>
            <p>
              Incorporated Scavex Ventures India Private Limited on December 16, 2020 in Udumalpet, Tamil Nadu—uniting 12 commercial divisions alongside Scavex Uplift India Foundation and Josiyar.in.
            </p>
          </article>
        </div>

        <div class="div-interactive-panel reveal" style="margin-top:34px;" data-interactive-tabs>
          <div class="div-int-head">
            <div>
              <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Leadership &amp; Practice Focus</span>
              <h3>Explore Core Pillars Guided by Mr. P. SenthilBalaji</h3>
            </div>
            <span class="sub-widget-badge">4 Areas of Leadership</span>
          </div>
          <div class="div-int-tabs" role="tablist" aria-label="Founder leadership pillars">
            <button type="button" class="div-int-tab" role="tab" aria-selected="true" data-tab-idx="0"><span>01</span><span>Vedic Astrology &amp; Vasthu</span></button>
            <button type="button" class="div-int-tab" role="tab" aria-selected="false" data-tab-idx="1"><span>02</span><span>Maritime Engineering</span></button>
            <button type="button" class="div-int-tab" role="tab" aria-selected="false" data-tab-idx="2"><span>03</span><span>Business Strategy &amp; Trade</span></button>
            <button type="button" class="div-int-tab" role="tab" aria-selected="false" data-tab-idx="3"><span>04</span><span>Community Upliftment</span></button>
          </div>
          <div class="div-int-panels" aria-live="polite">
            <div class="div-int-body" role="tabpanel" data-panel-idx="0">
              <div class="div-int-content">
                <span class="sub-panel-kicker">Astrology &amp; Spiritual Guidance</span>
                <h4>Honest, Culturally Rooted Horoscope &amp; Vasthu Insight</h4>
                <p>Through personal consultations and the Josiyar.in platform, Mr. P. SenthilBalaji guides families, professionals, and entrepreneurs with Vedic astrology, numerology, prashanam, palmistry, and Vasthu Shastra explained in plain, respectful language.</p>
              </div>
              <div class="div-int-side">
                <span class="sub-side-kicker">Related Practice</span>
                <p class="sub-side-focus">Josiyar.in &amp; Vedic Astrology</p>
                <a href="/businesses/vedic-astrology.html" class="btn btn-primary btn-sm">Explore Astrology Services →</a>
              </div>
            </div>
            <div class="div-int-body" role="tabpanel" data-panel-idx="1" hidden>
              <div class="div-int-content">
                <span class="sub-panel-kicker">Maritime Heritage</span>
                <h4>Real Shipyard &amp; Classification Experience</h4>
                <p>Experience with Vik-Sandvik (Wartsila) and Government of India research vessel Sindhu Sadhana (IMO 9608855) directly informs Scavex’s ship design review, OEM liaison, and IRS/DNV coordination.</p>
              </div>
              <div class="div-int-side">
                <span class="sub-side-kicker">Primary Division Link</span>
                <p class="sub-side-focus">Maritime &amp; Engineering Solutions</p>
                <a href="/businesses/maritime-engineering.html" class="btn btn-primary btn-sm">Explore Maritime →</a>
              </div>
            </div>
            <div class="div-int-body" role="tabpanel" data-panel-idx="2" hidden>
              <div class="div-int-content">
                <span class="sub-panel-kicker">Corporate &amp; Multi-Sector</span>
                <h4>Structured Growth Across Twelve Industries</h4>
                <p>Since launching CRM Business Solution &amp; Traders in 2017 across spirituality, cinema, politics, and sports, he has connected practical commercial coordination under one disciplined enterprise framework.</p>
              </div>
              <div class="div-int-side">
                <span class="sub-side-kicker">Related Platform</span>
                <p class="sub-side-focus">12 Sectors · 39 Service Tracks</p>
                <a href="/industries.html" class="btn btn-primary btn-sm">Explore Our Services →</a>
              </div>
            </div>
            <div class="div-int-body" role="tabpanel" data-panel-idx="3" hidden>
              <div class="div-int-content">
                <span class="sub-panel-kicker">Social &amp; Statutory Governance</span>
                <h4>Clear Distinction Between Commercial &amp; Foundation Work</h4>
                <p>Scavex maintains strict clarity separating general advisory and trading from regulated activities requiring statutory approvals, and clearly distinguishes commercial divisions from Scavex Uplift India Foundation.</p>
              </div>
              <div class="div-int-side">
                <span class="sub-side-kicker">Initiatives</span>
                <p class="sub-side-focus">Uplift India Foundation &amp; Josiyar.in</p>
                <a href="/initiatives.html" class="btn btn-primary btn-sm">View Initiatives →</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-surface">
      <div class="container">
        ${renderCenterHead({ title: "Mission, Vision & Governance Commitment", icon: "sparkles" })}
        <div class="split-grid" style="align-items:stretch;">
          <div class="info-panel reveal">
            <span class="eyebrow-pill">Corporate Mission</span>
            <h3 style="margin-top:12px;font-family:var(--font-display);font-size:1.38rem;font-weight:800;">Empowering Progress Across Twelve Sectors</h3>
            <p style="margin-top:10px;color:var(--ink-body);line-height:1.7;">${esc(COMPANY.mission)}</p>
          </div>
          <div class="info-panel section-gold reveal">
            <span class="eyebrow-pill is-gold">Long-Term Vision</span>
            <h3 style="margin-top:12px;font-family:var(--font-display);font-size:1.38rem;font-weight:800;">Responsible Enterprise Growth</h3>
            <p style="margin-top:10px;color:var(--ink-body);line-height:1.7;">${esc(COMPANY.vision)}</p>
          </div>
        </div>

        <div class="cta-banner reveal" style="margin-top:34px;">
          <span class="eyebrow-pill" style="background:#fff;"><span class="eyebrow-dot"></span>Direct Corporate Communication</span>
          <h2 class="cta-title" style="margin-top:12px;">Connect With Scavex Leadership &amp; Business Teams</h2>
          <p class="cta-copy">Reach our registered headquarters in Udumalpet, Tamil Nadu for strategic consulting, maritime coordination, industrial trading, cinema partnerships, or institutional enquiries.</p>
          <div style="margin-top:24px;display:flex;flex-wrap:wrap;justify-content:center;gap:12px;">
            <a href="/contact.html?category=general-corporate" class="btn btn-primary">Send Corporate Enquiry →</a>
            <a href="/industries.html" class="btn btn-secondary">Browse All 12 Divisions</a>
          </div>
        </div>
      </div>
    </section>`,
  })
);

const urls = [
  "/index.html",
  "/about.html",
  "/founder.html",
  "/industries.html",
  "/initiatives.html",
  "/contact.html",
  "/privacy-policy.html",
  "/terms.html",
  "/disclaimer.html",
  ...CATEGORIES.map((c) => `/businesses/${c.slug}.html`),
  ...CATEGORIES.flatMap((c) => c.subcategories.map((s) => `/businesses/${s.slug}.html`)),
];

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>https://scavex.in${u}</loc><lastmod>${today}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`
);

fs.writeFileSync(
  path.join(ROOT, "robots.txt"),
  `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: https://scavex.in/sitemap.xml\n`
);

console.log(`EXECUTIVE BENTO + INTERACTIVE PROCESS STAGE REBUILD COMPLETE: ${urls.length} HTML PAGES`);
