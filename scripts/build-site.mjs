import fs from "node:fs";
import path from "node:path";
import { COMPANY } from "./catalog.mjs";
import { DIVISIONS, DIVISION_GROUPS } from "./divisions-data.mjs";
import { CORPORATE_CATEGORIES } from "./corporate-data.mjs";
import {
  CORE_BRAND_KEYWORDS,
  JOSIYAR_KEYWORDS,
  FOUNDATION_KEYWORDS,
  ARCHITECTURE_KEYWORDS,
  DIVISION_KEYWORDS,
  ALL_SEO_KEYWORDS,
  getDivisionKeywordList,
} from "./seo-keywords.mjs";
import {
  FOUNDER_NAME_VARIANTS,
  FOUNDER_CLUSTER_1_NAMES,
  FOUNDER_CLUSTER_2_SCAVEX,
  FOUNDER_CLUSTER_3_GEOGRAPHY,
  FOUNDER_CLUSTER_4_SCALE,
  FOUNDER_CLUSTER_5_INITIATIVES,
  FOUNDER_CLUSTER_7_KNOWLEDGE,
  FOUNDER_CLUSTER_8_AEO_QUERIES,
  ALL_FOUNDER_KEYWORDS,
} from "./founder-entity-keywords.mjs";
import {
  renderPillHeading,
  renderServicesDirectoryPage,
  renderDivisionPage,
  renderSubcategoryPage,
  renderServiceDetailPage,
  renderCorporateHubPage,
  renderCorporateCategoryPage,
  renderCorporateItemPage,
} from "./page-renderers.mjs";

const ROOT = process.cwd();
const SERVICES_DIR = path.join(ROOT, "services");
const CORPORATE_DIR = path.join(ROOT, "corporate");
const OLD_BUSINESSES_DIR = path.join(ROOT, "businesses");

// Clean rebuild of foldered HTML directories
fs.rmSync(OLD_BUSINESSES_DIR, { recursive: true, force: true });
fs.rmSync(SERVICES_DIR, { recursive: true, force: true });
fs.rmSync(CORPORATE_DIR, { recursive: true, force: true });
fs.mkdirSync(SERVICES_DIR, { recursive: true });
fs.mkdirSync(CORPORATE_DIR, { recursive: true });

function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slugifyGroup(g) {
  return String(g).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

const TOTAL_SUBCATEGORIES = DIVISIONS.reduce((acc, d) => acc + d.subcategories.length, 0);
const TOTAL_SERVICE_PAGES = DIVISIONS.reduce((acc, d) => acc + d.totalServices, 0);
const TOTAL_CORPORATE_PAGES = CORPORATE_CATEGORIES.reduce((acc, c) => acc + c.totalItems, 0);

const ICONS = {
  briefcase: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  sparkles: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>`,
};

const ARROW_UP_RIGHT = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`;

function renderArchHead({ title, actionHref = "", icon = "briefcase" }) {
  const badgeInner = `${ICONS[icon] || ICONS.briefcase}${ARROW_UP_RIGHT}`;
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

function renderBracketHead({ title, href = "", icon = "sparkles" }) {
  return renderArchHead({ title, actionHref: href, icon });
}

function renderCenterHead({ title, icon = "sparkles" }) {
  return renderArchHead({ title, actionHref: "", icon });
}

function toCleanUrl(rawPath) {
  let s = String(rawPath || "/").trim();
  const hashIdx = s.indexOf("#");
  const hash = hashIdx === -1 ? "" : s.slice(hashIdx);
  if (hashIdx !== -1) s = s.slice(0, hashIdx);
  const qIdx = s.indexOf("?");
  const query = qIdx === -1 ? "" : s.slice(qIdx);
  if (qIdx !== -1) s = s.slice(0, qIdx);

  if (s === "" || s === "/" || s === "/index.html") return `/${query}${hash}`;
  if (s.endsWith("/index.html")) s = s.slice(0, -"/index.html".length) || "/";
  else if (s.endsWith(".html")) s = s.slice(0, -5);
  return `${s}${query}${hash}`;
}

function renderHeader(activePath) {
  const cleanActive = toCleanUrl(activePath).split(/[?#]/)[0];
  const megaCards = DIVISIONS.map((div) => {
    const groupSlug = div.group;
    const megaKw = [
      div.number,
      div.title,
      div.shortTitle,
      div.group,
      div.summary,
      ...div.subcategories.flatMap((s) => [s.title, ...s.items.map((it) => it.title)]),
    ]
      .join(" ")
      .toLowerCase();
    return `
    <a href="/services/${esc(div.slug)}" class="mega-cat-card mega-cat-direct" data-mega-group="${esc(groupSlug)}" data-mega-keywords="${esc(megaKw)}">
      <div class="mega-cat-head">
        <span class="mega-cat-num">${esc(div.number)}</span>
        <span class="mega-cat-subpill">${div.subcategories.length} Sub · ${div.totalServices} Pages</span>
      </div>
      <div class="mega-cat-title">${esc(div.shortTitle)}</div>
      <p class="mega-cat-mini">${esc(div.summary)}</p>
      <span class="mega-cat-go">Explore Division →</span>
    </a>`;
  }).join("");

  const mobileDivRows = DIVISIONS.map((div) => {
    const mobKw = [
      div.number,
      div.title,
      div.shortTitle,
      div.group,
      ...div.subcategories.flatMap((s) => [s.title, ...s.items.map((it) => it.title)]),
    ]
      .join(" ")
      .toLowerCase();
    return `
    <a href="/services/${esc(div.slug)}/index.html" class="mobile-div-row" data-mobile-keywords="${esc(mobKw)}">
      <span class="mobile-div-num">${esc(div.number)}</span>
      <span class="mobile-div-body">
        <strong>${esc(div.title)}</strong>
        <small>${div.subcategories.length} Subcategories · ${div.totalServices} Services</small>
      </span>
      <span class="mobile-div-arrow" aria-hidden="true">→</span>
    </a>`;
  }).join("");

  return `
  <header class="site-header">
    <div id="header-nav-shell" class="container header-inner">
      <a href="/index.html" class="brand-link" aria-label="Scavex Ventures India Private Limited Home">
        <img src="/assets/images/scavex-logo.png" alt="Scavex Ventures India Private Limited Logo" width="160" height="50">
        <span class="brand-text">
          <strong>SCAVEX VENTURES</strong>
          <span>India Private Limited</span>
        </span>
      </a>

      <nav class="desktop-nav" aria-label="Primary Navigation">
        <a href="/" class="nav-item-link" ${cleanActive === "/" ? 'aria-current="page"' : ""}>Home</a>
        <a href="/about" class="nav-item-link" ${cleanActive === "/about" ? 'aria-current="page"' : ""}>About Us</a>
        <a href="/founder" class="nav-item-link" ${cleanActive === "/founder" ? 'aria-current="page"' : ""}>Founder</a>
        <button type="button" id="mega-menu-trigger" class="nav-mega-btn ${cleanActive.startsWith("/services") ? "is-current-group" : ""}" aria-expanded="false" aria-controls="mega-menu-panel">
          <span>Our Services</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <a href="/corporate" class="nav-item-link" ${cleanActive.startsWith("/corporate") ? 'aria-current="page"' : ""}>Corporate</a>
        <a href="/initiatives" class="nav-item-link" ${cleanActive === "/initiatives" ? 'aria-current="page"' : ""}>Initiatives</a>
        <a href="/contact" class="nav-item-link" ${cleanActive === "/contact" ? 'aria-current="page"' : ""}>Contact Us</a>
      </nav>

      <div class="header-actions">
        <a href="/services" class="btn btn-primary btn-sm header-cta">
          All Services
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
            <p style="font-size:0.72rem;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:var(--scavex-green-accessible);">
              26 Commercial Business Divisions (${TOTAL_SUBCATEGORIES} Subcategories · ${TOTAL_SERVICE_PAGES} Services)
            </p>
            <p style="font-size:0.86rem;color:var(--ink-body);margin-top:2px;">
              Filter by sector or keyword below, or open the guided Services Directory.
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a href="/services" class="btn btn-dark-ink btn-sm">Services Directory →</a>
            <a href="/corporate/index.html" class="btn btn-mint btn-sm">Corporate Capabilities</a>
          </div>
        </div>
        <div class="mega-filter-bar">
          <div class="mega-filter-chips" role="group" aria-label="Filter divisions by sector">
            <button type="button" class="mega-filter-chip" data-mega-filter="all" aria-pressed="true">All (${DIVISIONS.length})</button>
            ${DIVISION_GROUPS
              .map(
                (g) =>
                  `<button type="button" class="mega-filter-chip" data-mega-filter="${esc(g.id)}" aria-pressed="false">${esc(g.label)}</button>`
              )
              .join("")}
          </div>
          <div>
            <label for="mega-menu-search" class="visually-hidden">Filter divisions or services</label>
            <input id="mega-menu-search" type="search" class="mega-search-input" placeholder="Filter 26 divisions or services...">
          </div>
        </div>
        <div class="mega-menu-grid mega-menu-grid-26">
          ${megaCards}
        </div>
        <p id="mega-menu-empty" hidden style="padding:18px;text-align:center;font-size:0.88rem;color:var(--ink-muted);">No matching business divisions found. Try another keyword or click &ldquo;All (${DIVISIONS.length})&rdquo;.</p>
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
              <li><a href="/" class="mobile-nav-link" ${cleanActive === "/" ? 'aria-current="page"' : ""}>Home</a></li>
              <li><a href="/about" class="mobile-nav-link" ${cleanActive === "/about" ? 'aria-current="page"' : ""}>About Us</a></li>
              <li><a href="/founder" class="mobile-nav-link" ${cleanActive === "/founder" ? 'aria-current="page"' : ""}>Founder &amp; CEO</a></li>
              <li><a href="/services" class="mobile-nav-link" ${cleanActive.startsWith("/services") ? 'aria-current="page"' : ""}>Our Services (26 Divisions)</a></li>
              <li><a href="/corporate" class="mobile-nav-link" ${cleanActive.startsWith("/corporate") ? 'aria-current="page"' : ""}>Corporate Governance (11 Pillars)</a></li>
              <li><a href="/initiatives" class="mobile-nav-link" ${cleanActive === "/initiatives" ? 'aria-current="page"' : ""}>Initiatives</a></li>
              <li><a href="/contact" class="mobile-nav-link" ${cleanActive === "/contact" ? 'aria-current="page"' : ""}>Contact Us</a></li>
            </ul>
          </nav>

          <div class="mobile-filter-wrap">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <p style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--scavex-green-accessible);">26 Commercial Divisions</p>
              <span id="mobile-cat-count" class="cat-count-status">${DIVISIONS.length} of ${DIVISIONS.length}</span>
            </div>
            <label for="mobile-cat-filter" class="visually-hidden">Search 26 commercial divisions</label>
            <input id="mobile-cat-filter" type="search" class="cat-quick-search" placeholder="Search 26 divisions or services...">
          </div>
          <div id="mobile-div-list" style="display:flex;flex-direction:column;gap:8px;">
            ${mobileDivRows}
          </div>
          <p id="mobile-cat-empty" hidden style="padding:14px 4px;font-size:0.84rem;color:var(--ink-muted);text-align:center;">No matching divisions found.</p>
        </div>
        <div class="mobile-drawer-foot">
          <a href="/index.html#what-we-offer" class="btn btn-primary">Explore 26 Divisions →</a>
          <a href="/contact.html" class="btn btn-secondary">Contact Our Team</a>
        </div>
      </div>
    </dialog>
  </header>`;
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
            Incorporated on ${esc(COMPANY.incorporationDate)} as a Versatile Multi-Vision Company, uniting 26 commercial divisions and 11 corporate enabling capabilities from Astrology to Artificial Intelligence to accelerate national economic growth.
          </p>
          <div style="margin-top:16px;" class="eyebrow-pill">
            <span class="eyebrow-dot"></span>
            ${esc(COMPANY.tagline)}
          </div>
        </div>

        <div>
          <h2 class="footer-heading">Featured Divisions (01–26)</h2>
          <ul class="footer-links">
            ${DIVISIONS.slice(0, 6)
              .map((d) => `<li><a href="/services/${esc(d.slug)}/index.html">${esc(d.number)}. ${esc(d.shortTitle)}</a></li>`)
              .join("")}
            <li><a href="/services" style="font-weight:700;color:var(--scavex-green-accessible);">Browse all 26 divisions &amp; ${TOTAL_SERVICE_PAGES} services →</a></li>
          </ul>
        </div>

        <div>
          <h2 class="footer-heading">Corporate &amp; Initiatives</h2>
          <ul class="footer-links">
            <li><a href="/index.html">Home</a></li>
            <li><a href="/about.html">About Us</a></li>
            <li><a href="/founder.html">Founder &amp; CEO</a></li>
            <li><a href="/corporate/index.html" style="font-weight:700;color:var(--scavex-green-accessible);">Corporate Capabilities (27–37)</a></li>
            <li><a href="/initiatives.html">Initiatives &amp; Brands</a></li>
            <li><a href="/contact.html">Contact Us</a></li>
            <li style="margin-top:10px;"><a href="/services/government-schemes-and-development-support/index.html">Scavex Uplift India Foundation</a></li>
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
        <p style="font-size:0.78rem;line-height:1.65;color:var(--ink-secondary);margin-bottom:8px;">
          <strong>Corporate Registry &amp; Leadership:</strong> <strong>P. SenthilBalaji</strong> (SenthilBalaji P, P Senthil Balaji, Senthil Balaji P) is Founder &amp; CEO of ${esc(COMPANY.name)} (Scavex Group India) · RoC Coimbatore private company · Incorporated 16 December 2020 · Privately held company limited by shares · Non-government company, Tamil Nadu · Verified revenue &gt; ₹10 crores · Single-window business partner India serving Udumalpet, Coimbatore, Tamil Nadu, pan-India B2B supply, and global trade.
        </p>
        <p style="font-size:0.78rem;line-height:1.65;color:var(--ink-muted);">
          ${esc(COMPANY.generalDisclaimer)}
        </p>
        <div class="footer-legal-bar">
          <p>© 2020–2026 ${esc(COMPANY.name)}. All Rights Reserved.</p>
          <p class="footer-watermark">site by Coralgenz Global</p>
          <div class="footer-legal-links">
            <a href="/services">Services Directory</a>
            <a href="/corporate">Governance Charter</a>
            <a href="/sitemap.xml">Sitemap</a>
            <a href="/privacy-policy.html">Privacy Policy</a>
            <a href="/terms.html">Terms &amp; Conditions</a>
            <a href="/disclaimer.html">Legal Disclaimer</a>
          </div>
        </div>
      </div>
    </div>
  </footer>`;
}

function getParentContext(cleanCanon) {
  if (!cleanCanon || cleanCanon === "/") return null;
  const parts = cleanCanon.replace(/^\/+/, "").split("/").filter(Boolean);
  if (parts[0] === "services") {
    if (parts.length === 1) return { href: "/", label: "Home", enquireHref: "/contact" };
    if (parts.length === 2) return { href: "/services", label: "All 26 Divisions", enquireHref: `/contact?division=${encodeURIComponent(parts[1])}` };
    if (parts.length === 3) return { href: `/services/${parts[1]}`, label: "Parent Division", enquireHref: `/contact?division=${encodeURIComponent(parts[1])}&subcategory=${encodeURIComponent(parts[2])}` };
    return { href: `/services/${parts[1]}/${parts[2]}`, label: "Parent Subcategory", enquireHref: `/contact?division=${encodeURIComponent(parts[1])}&subcategory=${encodeURIComponent(parts[2])}&service=${encodeURIComponent(parts[3])}` };
  }
  if (parts[0] === "corporate") {
    if (parts.length === 1) return { href: "/", label: "Home", enquireHref: "/contact?scope=corporate" };
    if (parts.length === 2) return { href: "/corporate", label: "Corporate Hub", enquireHref: `/contact?scope=corporate&division=${encodeURIComponent(parts[1])}` };
    return { href: `/corporate/${parts[1]}`, label: "Corporate Pillar", enquireHref: `/contact?scope=corporate&division=${encodeURIComponent(parts[1])}&service=${encodeURIComponent(parts[2])}` };
  }
  return { href: "/", label: "Home", enquireHref: "/contact" };
}

function renderPageNavStrip(cleanCanon) {
  const ctx = getParentContext(cleanCanon);
  if (!ctx) return "";
  const isContact = cleanCanon === "/contact";
  return `
  <div class="page-nav-strip">
    <div class="container page-nav-inner">
      <div class="page-nav-left">
        <button type="button" class="page-back-btn" data-smart-back data-fallback-href="${esc(ctx.href)}">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          <span>Go Back</span>
        </button>
        <a href="${esc(ctx.href)}" class="page-parent-pill">↑ ${esc(ctx.label)}</a>
      </div>
      <div class="page-nav-actions">
        <button type="button" class="page-util-btn" data-ux-open-search>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <span>Find Service</span>
        </button>
        <button type="button" class="page-util-btn" data-copy-link>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          <span>Share Link</span>
        </button>
        ${!isContact ? `<a href="${esc(ctx.enquireHref)}" class="page-util-btn" style="border-color:var(--scavex-green-accessible);color:var(--scavex-green-accessible);">Enquire →</a>` : ""}
      </div>
    </div>
  </div>`;
}

const BUILD_DATE = new Date().toISOString().slice(0, 10);

const HOME_FAQS = [
  {
    q: "What is Scavex Ventures India Private Limited (scavex.in)?",
    a: "Scavex Ventures India Private Limited (scavex.in) is a privately held company limited by shares and a non-government company registered with RoC Coimbatore, incorporated on 16 December 2020 in Udumalpet, Tiruppur district, Tamil Nadu, India. Operating as a Versatile Multi-Vision Company and single-window business partner across India, Scavex Group India unites 26 business divisions, 116 subcategories, 312+ services, and 11 corporate governance pillars, with verified revenue of ₹10 crores. It is unrelated to any overseas financial tickers or funds using the symbol SCAVX.",
  },
  {
    q: "Who is the Founder & CEO of Scavex Ventures India Private Limited?",
    a: "Scavex Ventures India Private Limited is led by Founder & CEO Mr. P. SenthilBalaji (Senthilbalaji P Scavex), a Mechanical Engineering and Shipbuilding & Naval Architecture professional (formerly Design Engineer at Vik-Sandvik / Wartsila and Owner's Representative on RV Sindhu Sadhana, IMO 9608855) as well as a practising Vedic Astrologer stewarding Josiyar.in.",
  },
  {
    q: "How many business divisions and services does Scavex Ventures operate?",
    a: "Scavex Ventures operates 26 commercial business divisions spanning 116 subcategories and 312+ specialist services—ranging from Professional & Technical Consulting, Maritime & Shipbuilding, Film & Entertainment, and Vedic Astrology to Industrial Equipment, Food & Beverages, Textiles & Spinning Mill Machinery, Agriculture, Blockchain, and Mining—plus 11 corporate governance pillars (Sections 27–37).",
  },
  {
    q: "What services does Josiyar.in by Scavex provide?",
    a: "Josiyar.in (https://josiyar.in/) is the official digital astrology and spiritual platform by Scavex Ventures, offering online Vedic astrology, Tamil astrology, horoscope consultation, jathagam reading, marriage matching, daily panchangam, Vasthu consultation, muhurtham dates, numerology guidance, birth chart analysis, transit predictions, remedies advisory, and online astrologer booking.",
  },
  {
    q: "What is Scavex Uplift India Foundation?",
    a: "Scavex Uplift India Foundation (https://www.scavexfoundation.org/) is Scavex's social impact and entrepreneurship initiative in Udumalpet, Coimbatore, and across Tamil Nadu and India—supporting youth entrepreneurship, rural startup mentoring, women entrepreneurship uplift programs, skill development, farmer empowerment, self-help group enterprise support, vocational training, and rural livelihood programs.",
  },
  {
    q: "Where is Scavex Ventures headquartered and how can businesses contact the company?",
    a: "Scavex Ventures India Private Limited is headquartered at 1/272 B, Vijaya Nagar, Erippalayam, Udumalpet, Tirupur dt. 642126, Tamil Nadu, India (serving Coimbatore, Tamil Nadu, pan-India B2B supply, and global trade). Enquiries can be submitted via https://scavex.in/contact, by calling +91 93630 65266 (Mon–Fri, 8:00 AM – 5:00 PM IST), or by emailing contact@scavex.in.",
  },
];

function renderDocument({ title, description, canonicalPath, activePath, bodyHtml, includeIntro = false, jsonLd = null, keywords = "", ogImage = "/assets/images/scavex-logo.png", noindex = false }) {
  const cleanCanon = toCleanUrl(canonicalPath).split(/[?#]/)[0];
  const fullCanonicalUrl = `https://scavex.in${cleanCanon === "/" ? "/" : cleanCanon}`;
  const fullOgImage = ogImage.startsWith("http") ? ogImage : `https://scavex.in/${ogImage.replace(/^\/+/, "")}`;

  const rewriteBodyPaths = (htmlStr) =>
    String(htmlStr || "")
      .replace(/<img(?![^>]*decoding=)/g, '<img decoding="async"')
      .replace(/\b(href|data-base-href)="\/index\.html([?#][^"]*)?"/g, (_, attr, tail) => `${attr}="/${tail || ""}"`)
      .replace(/\b(href|data-base-href)="(\/[^"#?]+)\/index\.html([?#][^"]*)?"/g, (_, attr, base, tail) => `${attr}="${base}${tail || ""}"`)
      .replace(/\b(href|data-base-href)="(\/[^"#?]+)\.html([?#][^"]*)?"/g, (_, attr, base, tail) => `${attr}="${base}${tail || ""}"`);

  const founderPersonJsonLd = {
    "@type": "Person",
    "@id": "https://scavex.in/#founder",
    name: "P. SenthilBalaji",
    alternateName: FOUNDER_NAME_VARIANTS.filter((n) => n !== "P. SenthilBalaji"),
    jobTitle: "Founder & CEO",
    description:
      "P. SenthilBalaji (also written SenthilBalaji P, P Senthil Balaji, Senthil Balaji P, and P. Senthil Balaji) is the Founder and CEO of Scavex Ventures India Private Limited, a privately held, non-government company limited by shares, incorporated on 16 December 2020 and registered with RoC Coimbatore at Udumalpet, Tamil Nadu.",
    disambiguatingDescription:
      "Founder and CEO of Scavex Ventures India Private Limited (Udumalpet, Tamil Nadu, RoC Coimbatore, incorporated 16 December 2020, verified revenue of more than ₹10 crores), operating 26 commercial business divisions, 116 subcategories, 312+ services, 11 corporate governance pillars, Josiyar.in, and Scavex Uplift India Foundation.",
    worksFor: { "@id": "https://scavex.in/#organization" },
    affiliation: [
      { "@id": "https://scavex.in/#organization" },
      { "@type": "Organization", name: "Josiyar.in", url: "https://josiyar.in/" },
      { "@type": "Organization", name: "Scavex Uplift India Foundation", url: "https://www.scavexfoundation.org/" },
    ],
    workLocation: {
      "@type": "Place",
      name: "Udumalpet, Tiruppur District, Tamil Nadu, India",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1/272 B, Vijaya Nagar, Erippalayam",
        addressLocality: "Udumalpet",
        addressRegion: "Tamil Nadu",
        postalCode: "642126",
        addressCountry: "IN",
      },
    },
    url: "https://scavex.in/founder",
    mainEntityOfPage: "https://scavex.in/founder",
    image: {
      "@type": "ImageObject",
      url: "https://scavex.in/assets/images/p-senthilbalaji-founder-ceo-scavex-ventures-india.jpg",
      caption: "P. SenthilBalaji, Founder and CEO of Scavex Ventures India Private Limited, Udumalpet, Tamil Nadu",
    },
    sameAs: [
      "https://scavex.in/founder",
      "https://josiyar.in/",
      "https://www.scavexfoundation.org/",
      "https://github.com/scavexdomains-lang",
    ],
    knowsAbout: Array.from(
      new Set([
        "Mechanical Engineering",
        "Shipbuilding and Naval Architecture",
        "Vedic Astrology",
        "Multi-Sector Corporate Management",
        ...DIVISIONS.map((d) => d.title),
        ...ALL_FOUNDER_KEYWORDS,
      ])
    ),
  };

  const orgJsonLd = {
    "@type": "Organization",
    "@id": "https://scavex.in/#organization",
    name: COMPANY.name,
    legalName: COMPANY.name,
    alternateName: ["Scavex", "Scavex Ventures", "Scavex Ventures India", "Scavex India"],
    url: "https://scavex.in/",
    logo: {
      "@type": "ImageObject",
      url: "https://scavex.in/assets/images/scavex-logo.png",
      width: 512,
      height: 160,
    },
    image: "https://scavex.in/assets/images/scavex-logo.png",
    description: COMPANY.heroDescription,
    disambiguatingDescription:
      "Scavex Ventures India Private Limited (scavex.in) is a multi-sector Indian private limited company incorporated on December 16, 2020 in Udumalpet, Tamil Nadu—distinct from unrelated financial tickers or investment funds using the symbol SCAVX.",
    foundingDate: "2020-12-16",
    founder: { "@id": "https://scavex.in/#founder" },
    sameAs: [
      "https://josiyar.in/",
      "https://www.scavexfoundation.org/",
      "https://github.com/scavexdomains-lang",
    ],
    knowsAbout: Array.from(new Set([...DIVISIONS.map((d) => d.title), ...ALL_SEO_KEYWORDS])),
    areaServed: [
      { "@type": "City", name: "Udumalpet" },
      { "@type": "City", name: "Coimbatore" },
      { "@type": "State", name: "Tamil Nadu" },
      { "@type": "Country", name: "India" },
      "Worldwide",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "1/272 B, Vijaya Nagar, Erippalayam",
      addressLocality: "Udumalpet",
      addressRegion: "Tamil Nadu",
      postalCode: "642126",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: COMPANY.phone,
        email: "contact@scavex.in",
        contactType: "corporate enquiries",
        areaServed: "IN",
        availableLanguage: ["English", "Tamil"],
      },
      {
        "@type": "ContactPoint",
        email: "support@scavex.in",
        contactType: "customer support",
        areaServed: "IN",
        availableLanguage: ["English", "Tamil"],
      },
    ],
  };

  const websiteJsonLd = {
    "@type": "WebSite",
    "@id": "https://scavex.in/#website",
    url: "https://scavex.in/",
    name: COMPANY.name,
    alternateName: "Scavex Ventures India",
    publisher: { "@id": "https://scavex.in/#organization" },
    inLanguage: "en-IN",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://scavex.in/services?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };

  // Auto-generate clean BreadcrumbList schema (Home = https://scavex.in/, segments without .html)
  const segs = cleanCanon === "/" ? [] : cleanCanon.replace(/^\/+/, "").split("/");
  const breadcrumbItems = [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://scavex.in/" },
    ...segs.map((seg, i) => ({
      "@type": "ListItem",
      position: i + 2,
      name: seg.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      item: `https://scavex.in/${segs.slice(0, i + 1).join("/")}`,
    })),
  ];

  const extraNodes = Array.isArray(jsonLd)
    ? jsonLd.filter(Boolean).map((n) => ({ ...n, "@context": undefined }))
    : jsonLd
    ? [{ ...jsonLd, "@context": undefined }]
    : [];

  const pageSchemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      orgJsonLd,
      founderPersonJsonLd,
      websiteJsonLd,
      {
        "@type": "WebPage",
        "@id": `${fullCanonicalUrl}#webpage`,
        url: fullCanonicalUrl,
        name: title,
        description,
        isPartOf: { "@id": "https://scavex.in/#website" },
        about: { "@id": "https://scavex.in/#organization" },
        primaryImageOfPage: { "@type": "ImageObject", url: fullOgImage },
        dateModified: BUILD_DATE,
        inLanguage: "en-IN",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".hero-desc", ".lvl2-hero-intro", ".lvl3-lead", ".lvl4-lead"],
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbItems,
      },
      ...extraNodes,
    ],
  };

  const renderedShell = rewriteBodyPaths(`
  <a href="#main-content" class="skip-link">Skip to main content</a>
  ${
    includeIntro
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
    ${renderPageNavStrip(cleanCanon)}
    ${bodyHtml}
  </main>
  ${renderFooter()}`);

  const metaKeywords = keywords
    ? `${keywords}, ${CORE_BRAND_KEYWORDS.slice(0, 8).join(", ")}`
    : `${title}, ${[...CORE_BRAND_KEYWORDS, ...ARCHITECTURE_KEYWORDS].join(", ")}`;

  return `<!DOCTYPE html>
<html lang="en-IN" data-base-prefix="/">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="keywords" content="${esc(metaKeywords)}">
  <meta name="author" content="P. SenthilBalaji — Founder & CEO, Scavex Ventures India Private Limited">
  <meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"}">
  ${noindex ? "" : `<meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">\n  <meta name="bingbot" content="index, follow">\n  <link rel="canonical" href="${esc(fullCanonicalUrl)}">\n  <link rel="alternate" hreflang="en-IN" href="${esc(fullCanonicalUrl)}">\n  <link rel="alternate" hreflang="x-default" href="${esc(fullCanonicalUrl)}">`}
  <meta name="theme-color" content="#123c32">
  <link rel="manifest" href="/site.webmanifest">
  <meta property="og:site_name" content="Scavex Ventures India Private Limited">
  <meta property="og:locale" content="en_IN">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(fullCanonicalUrl)}">
  <meta property="og:image" content="${esc(fullOgImage)}">
  <meta property="og:image:alt" content="${esc(title)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(fullOgImage)}">
  <link rel="icon" href="/favicon.ico?v=3" sizes="any">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/images/favicon-32x32.png?v=3">
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/images/scavex-icon.png?v=3">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/images/apple-touch-icon.png?v=3">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&family=Manrope:wght@500;600;700;800&family=Newsreader:ital,opsz,wght@0,6..72,500;0,6..72,600;1,6..72,500;1,6..72,600&family=Outfit:wght@600;700;800&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/css/styles.css">
  <script type="application/ld+json">${JSON.stringify(pageSchemaGraph)}</script>
</head>
<body>
  ${renderedShell}
  <script type="module" src="/assets/js/main.js"></script>
</body>
</html>`;
}

/* ============================================================
   SEARCH INDEX FOR #ux-quick-finder (323 Destination Pages)
   ============================================================ */
const searchEntries = [
  ...DIVISIONS.map((d) => ({
    kind: "Division",
    badge: `Division ${d.number}`,
    title: d.title,
    subtitle: `${d.subcategories.length} Subcategories · ${d.totalServices} Services`,
    href: `/services/${d.slug}`,
    image: d.image,
    keywords: `${d.number} ${d.title} ${d.shortTitle} ${d.group} ${d.summary}`.toLowerCase(),
  })),
  ...DIVISIONS.flatMap((d) =>
    d.subcategories.map((s) => ({
      kind: "Subcategory",
      badge: `${d.shortTitle}`,
      title: s.title,
      subtitle: `${s.items.length} Services · ${s.summary}`,
      href: `/services/${d.slug}/${s.slug}`,
      image: s.image,
      keywords: `${d.title} ${s.title} ${s.summary} ${s.items.map((i) => i.title).join(" ")}`.toLowerCase(),
    }))
  ),
  ...DIVISIONS.flatMap((d) =>
    d.subcategories.flatMap((s) =>
      s.items.map((it) => ({
        kind: "Service",
        badge: s.title,
        title: it.title,
        subtitle: `${d.title} — ${it.summary}`,
        href: `/services/${d.slug}/${s.slug}/${it.slug}`,
        image: it.image,
        keywords: `${it.title} ${s.title} ${d.title} ${it.summary}`.toLowerCase(),
      }))
    )
  ),
  ...CORPORATE_CATEGORIES.map((c) => ({
    kind: "Corporate",
    badge: `Pillar ${c.number}`,
    title: c.title,
    subtitle: `${c.totalItems} Governance Mandates · ${c.summary}`,
    href: `/corporate/${c.slug}`,
    image: c.image,
    keywords: `corporate governance ${c.title} ${c.summary}`.toLowerCase(),
  })),
  ...CORPORATE_CATEGORIES.flatMap((c) =>
    c.items.map((it) => ({
      kind: "Mandate",
      badge: `Corp ${c.number}`,
      title: it.title,
      subtitle: `${c.title} — ${it.summary}`,
      href: `/corporate/${c.slug}/${it.slug}`,
      image: it.image,
      keywords: `corporate ${c.title} ${it.title} ${it.summary}`.toLowerCase(),
    }))
  ),
];

const catalogTree = {
  divisions: DIVISIONS.map((d) => ({
    number: d.number,
    slug: d.slug,
    title: d.title,
    shortTitle: d.shortTitle,
    group: d.group,
    groupLabel: d.groupLabel,
    url: `/services/${d.slug}`,
    subcategories: d.subcategories.map((s) => ({
      number: s.number,
      slug: s.slug,
      title: s.title,
      url: `/services/${d.slug}/${s.slug}`,
      items: s.items.map((it) => ({
        number: it.number,
        slug: it.slug,
        title: it.title,
        url: `/services/${d.slug}/${s.slug}/${it.slug}`,
      })),
    })),
  })),
  corporate: CORPORATE_CATEGORIES.map((c) => ({
    number: c.number,
    slug: c.slug,
    title: c.title,
    shortTitle: c.shortTitle,
    url: `/corporate/${c.slug}`,
    items: c.items.map((it) => ({
      number: it.number,
      slug: it.slug,
      title: it.title,
      url: `/corporate/${c.slug}/${it.slug}`,
    })),
  })),
};

fs.writeFileSync(
  path.join(ROOT, "assets/js/catalog-data.js"),
  `window.SCAVEX_SEARCH_INDEX = ${JSON.stringify(searchEntries)};\nwindow.SCAVEX_CATALOG_TREE = ${JSON.stringify(catalogTree)};\n`
);

/* ============================================================
   HOMEPAGE #what-we-offer: ONLY 26 MAIN CUSTOMER DIVISIONS
   ============================================================ */
function renderHomeMainServicesSection() {
  const cards = DIVISIONS.map((div, idx) => {
    const groupSlug = div.group;
    const kw = [
      div.number,
      div.title,
      div.shortTitle,
      div.group,
      div.summary,
      ...div.subcategories.flatMap((s) => [s.title, ...s.items.map((it) => it.title)]),
    ]
      .join(" ")
      .toLowerCase();
    const previewSubs = div.subcategories.slice(0, 3);
    const extraCount = Math.max(0, div.subcategories.length - previewSubs.length);

    return `
    <a href="/services/${esc(div.slug)}/index.html" class="main-svc-card reveal" data-cat-group="${esc(groupSlug)}" data-cat-keywords="${esc(kw)}">
      <div class="main-svc-media">
        <img src="${esc(div.image)}" alt="${esc(div.imageAlt)}" loading="${idx < 6 ? "eager" : "lazy"}">
        <span class="main-svc-badge">${div.subcategories.length} Subcategories · ${div.totalServices} Services</span>
      </div>
      <div class="main-svc-body">
        <span class="main-svc-kicker">Division ${esc(div.number)} · ${esc(div.group)}</span>
        <h3 class="main-svc-title">${esc(div.title)}</h3>
        <p class="main-svc-desc">${esc(div.summary)}</p>
        <div class="main-svc-subpills" aria-label="Featured subcategories">
          ${previewSubs.map((s) => `<span class="main-svc-subpill">${esc(s.title)}</span>`).join("")}
          ${extraCount > 0 ? `<span class="main-svc-subpill">+${extraCount} more</span>` : ""}
        </div>
        <div class="main-svc-foot">
          <span class="main-svc-cta-label">View Subcategories</span>
          <span class="main-svc-arrow-circle" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </span>
        </div>
      </div>
    </a>`;
  }).join("");

  return `
  <p class="section-lead-clean reveal">Select any of our 26 main business divisions below to open its subcategories and individual specialist service pages.</p>

  <search class="main-svc-toolbar reveal" aria-label="Filter 26 business divisions">
    <div class="cat-filter-chips" role="group" aria-label="Filter 26 business divisions by sector">
      <button type="button" class="cat-filter-chip" data-cat-group-filter="all" aria-pressed="true">All (${DIVISIONS.length})</button>
      ${DIVISION_GROUPS
        .map(
          (g) =>
            `<button type="button" class="cat-filter-chip" data-cat-group-filter="${esc(g.id)}" aria-pressed="false">${esc(g.label)}</button>`
        )
        .join("")}
    </div>
    <div class="cat-filter-meta">
      <label for="cat-quick-search" class="visually-hidden">Search 26 divisions, subcategories, or services</label>
      <input id="cat-quick-search" type="search" class="cat-quick-search" placeholder="Search divisions or 313 services...">
      <span id="cat-count-status" class="cat-count-status">${DIVISIONS.length} of ${DIVISIONS.length}</span>
      <button type="button" id="cat-filter-reset" class="btn btn-secondary btn-sm" hidden>Reset</button>
    </div>
  </search>

  <div id="cat-deep-matches" class="cat-deep-matches" hidden></div>

  <div id="main-categories-grid" class="main-svc-grid">
    ${cards}
  </div>

  <div id="cat-filter-empty" hidden class="info-panel" style="margin-top:20px;text-align:center;">
    <p style="font-weight:700;">No business divisions matched that search or sector filter.</p>
    <p style="font-size:0.88rem;color:var(--ink-body);margin-top:4px;">Reset the filter below to show all ${DIVISIONS.length} business divisions.</p>
    <button type="button" id="cat-empty-reset-btn" class="btn btn-primary btn-sm" style="margin-top:12px;">Show All ${DIVISIONS.length} Divisions</button>
  </div>`;
}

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
        <div class="scavex-h1-box">
          <h1 class="hero-title">
            Premium Brand for <span class="text-brand-gradient">Premiers.</span>
          </h1>
        </div>
        <p class="hero-subtitle-accent">${esc(COMPANY.tagline)}</p>
        <p class="hero-desc">${esc(COMPANY.heroDescription)}</p>

        <div class="hero-cta-row">
          <a href="#what-we-offer" class="btn btn-primary">
            Explore 26 Divisions <span class="btn-arrow" aria-hidden="true">→</span>
          </a>
          <a href="/contact.html" class="btn btn-secondary">Contact Our Team</a>
        </div>

        <div class="metric-ribbon">
          <div class="metric-pill">
            <p class="metric-val">Dec 2020</p>
            <p class="metric-lbl">Incorporated</p>
          </div>
          <div class="metric-pill">
            <p class="metric-val">${DIVISIONS.length}</p>
            <p class="metric-lbl">Business Divisions</p>
          </div>
          <div class="metric-pill">
            <p class="metric-val">${TOTAL_SERVICE_PAGES}</p>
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
            <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Versatile Multi-Vision Company · Est. ${esc(COMPANY.incorporationDate)}</span>
            <h3 style="margin-top:14px;font-family:var(--font-display);font-size:clamp(1.55rem,2.8vw,2.1rem);font-weight:800;color:var(--ink-primary);line-height:1.18;">
              SCAVEX VENTURES <span class="text-brand-gradient">INDIA PVT LTD</span>
            </h3>
            <p style="margin-top:14px;font-size:0.96rem;color:var(--ink-body);line-height:1.7;">
              Operating as a true <strong>Versatile Multi-Vision Company</strong>, ${esc(COMPANY.name)} provides <strong>All Kind of comprehensive solutions across every major sector</strong>—spanning Vedic Astrology, Cinema, Maritime Engineering, Politics &amp; Public Affairs, Corporate Advisory, Agriculture, Industrial Manufacturing, Infrastructure, Healthcare, Textiles, Environmental Recovery, and Artificial Intelligence across ${DIVISIONS.length} business divisions. Guided by Founder &amp; CEO <strong>${esc(COMPANY.founder.name)}</strong> (Mechanical Engineering, Naval Architecture &amp; Owner's Representative on <em>Sindhu Sadhana</em>, IMO 9608855), we connect specialised expertise to boost per capita income and advance national economic development.
            </p>
            <div class="about-pillars-mini">
              <span class="about-mini-chip"><span class="eyebrow-dot"></span>A-to-Z All-Sector Solutions</span>
              <span class="about-mini-chip"><span class="eyebrow-dot"></span>${DIVISIONS.length} Customer Divisions</span>
              <span class="about-mini-chip"><span class="eyebrow-dot"></span>${CORPORATE_CATEGORIES.length} Governance Pillars</span>
            </div>
            <div style="margin-top:22px;display:flex;flex-wrap:wrap;align-items:center;gap:12px;">
              <a href="/about.html" class="about-logo-btn">
                <span class="about-logo-btn-icon">
                  <img src="/assets/images/scavex-icon.png" alt="" width="24" height="24">
                </span>
                <span>Read More About Scavex →</span>
              </a>
              <a href="/corporate/index.html" class="btn btn-mint btn-sm">Corporate Capabilities</a>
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

  <!-- 05. WHAT WE OFFER (26 Main Commercial Divisions Only) -->
  <section id="what-we-offer" class="section section-surface">
    <div class="container">
      ${renderArchHead({
        title: "What We Offer — 26 Business Divisions",
        actionHref: "/contact.html",
      })}

      ${renderHomeMainServicesSection()}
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

      <div class="why-advantage-grid">
        ${[
          {
            num: "01",
            tag: "One Group",
            ratio: 96,
            title: "26 Sector Divisions Under One Roof",
            desc: "Work with one structured Indian enterprise covering consulting, maritime engineering, cinema, industrial trading, agriculture, digital tech, and wellness.",
            linkText: "Explore 26 Divisions",
            href: "/index.html#what-we-offer",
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
            tag: "Clear Navigation",
            ratio: 94,
            title: "Focused Service Pages Without Clutter",
            desc: "Every one of our 26 divisions branches cleanly into dedicated subcategories and 182 specialist pages explained in plain English.",
            linkText: "Browse Advisory",
            href: "/services/corporate-management-and-business-consultancy/index.html",
            icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
          },
          {
            num: "04",
            tag: "Integrity",
            ratio: 100,
            title: "Transparent Legal & Licensing Boundaries",
            desc: "Clear distinction separating commercial advisory and B2B trading from statutory licences, SEBI/RBI financial permissions, and social foundation grants.",
            linkText: "Legal & Compliance",
            href: "/disclaimer.html",
            icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
          },
        ]
          .map(
            (card) => `
          <article class="why-adv-card reveal">
            <div class="why-adv-top">
              <div class="why-adv-icon" aria-hidden="true">${card.icon}</div>
              <span class="why-adv-tag">${esc(card.num)} · ${esc(card.tag)}</span>
            </div>
            <h3>${esc(card.title)}</h3>
            <p>${esc(card.desc)}</p>
            <div class="why-adv-meter">
              <span style="width:${card.ratio}%;"></span>
            </div>
            <a href="${esc(card.href)}" class="why-adv-link">${esc(card.linkText)} →</a>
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
        title: "Founder & CEO",
        actionHref: "/founder.html",
        icon: "briefcase",
      })}

      <div class="founder-exec-card reveal">
        <div class="founder-exec-grid">
          <div class="founder-exec-media">
            <div class="founder-exec-portrait-box">
              <img class="founder-exec-img" src="/assets/images/p-senthilbalaji-founder-ceo-scavex-ventures-india.jpg" alt="P. SenthilBalaji, Founder and CEO of Scavex Ventures India Private Limited, Udumalpet, Tamil Nadu" loading="lazy">
            </div>
            <div class="founder-exec-nameplate">
              <strong>P. SenthilBalaji</strong>
              <span>Founder &amp; CEO · Scavex Ventures</span>
              <small>Udumalpet, Tamil Nadu · RoC Coimbatore</small>
            </div>
          </div>

          <div class="founder-exec-content">
            <div class="founder-role-pills">
              <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Founder &amp; CEO · Scavex Ventures India Pvt Ltd</span>
              <span class="eyebrow-pill is-gold">Vedic Astrologer · Josiyar.in</span>
            </div>
            <h3 class="founder-home-title">
              P. SenthilBalaji — Founder &amp; CEO, Scavex Ventures India Private Limited
            </h3>
            <p class="founder-home-copy">
              <strong>P. SenthilBalaji</strong> (also written <em>SenthilBalaji P</em>, <em>P Senthil Balaji</em>, <em>Senthil Balaji P</em>, and <em>P. Senthil Balaji</em>) is the Founder and CEO of <strong>Scavex Ventures India Private Limited</strong>, a privately held, non-government company limited by shares, incorporated on 16 December 2020 and registered with RoC Coimbatore at Udumalpet, Tamil Nadu. Trained in Mechanical Engineering and Shipbuilding &amp; Naval Architecture (Vik-Sandvik / Wartsila; Owner’s Representative on RV <em>Sindhu Sadhana</em>, IMO 9608855), he leads a Versatile Multi-Vision Company with verified revenue of more than ₹10 crores across 26 commercial divisions, 116 subcategories, 312+ services, 11 corporate governance pillars, <strong>Josiyar.in</strong>, and <strong>Scavex Uplift India Foundation</strong>.
            </p>

            <div class="founder-quad-grid">
              <div class="founder-quad-item">
                <span class="founder-fact-icon" aria-hidden="true">★</span>
                <div>
                  <small>Vedic Astrologer</small>
                  <strong>Horoscope, Prashanam &amp; Josiyar.in</strong>
                </div>
              </div>
              <div class="founder-quad-item">
                <span class="founder-fact-icon" aria-hidden="true">⚙</span>
                <div>
                  <small>Academic Root</small>
                  <strong>Mechanical &amp; Naval Architecture</strong>
                </div>
              </div>
              <div class="founder-quad-item">
                <span class="founder-fact-icon" aria-hidden="true">⚓</span>
                <div>
                  <small>Ship Design &amp; Vessel</small>
                  <strong>Vik-Sandvik · RV Sindhu Sadhana</strong>
                </div>
              </div>
              <div class="founder-quad-item">
                <span class="founder-fact-icon" aria-hidden="true">🏛</span>
                <div>
                  <small>Scavex Ventures</small>
                  <strong>Incorporated Dec 16, 2020</strong>
                </div>
              </div>
            </div>

            <div class="founder-home-actions">
              <a href="/founder.html" class="btn btn-primary btn-sm">Read Full Founder Profile →</a>
              <a href="/services/astrology-spirituality-and-wellness/astrology/vedic-astrology.html" class="btn btn-gold btn-sm">Astrology &amp; Josiyar.in Services</a>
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
            <a href="https://www.scavexfoundation.org/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Explore Foundation Details ↗</a>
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
            <a href="/services/josiyar-in-astrology-and-spiritual-platform/index.html" class="btn btn-secondary btn-sm">View Platform Details</a>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- 10. CONTACT PAVILION CTA -->
  <section class="section" style="background:#ffffff;">
    <div class="container">
      ${renderCenterHead({ title: "Have a Business Opportunity in Mind?" })}

      <div class="about-showcase-card reveal">
        <div class="split-grid" style="align-items:center;">
          <div>
            <h3 style="font-family:var(--font-display);font-size:clamp(1.4rem,2.5vw,1.9rem);font-weight:800;color:var(--ink-primary);">
              Start a Structured Conversation
            </h3>
            <p style="margin-top:10px;color:var(--ink-body);font-size:0.95rem;">
              Connect directly with our Udumalpet corporate desk by phone or official email for tailored coordination across all 26 divisions.
            </p>
            <div style="margin-top:22px;display:flex;flex-wrap:wrap;gap:12px;">
              <a href="/contact.html" class="btn btn-primary">Contact Details &amp; Channels →</a>
              <a href="/services" class="btn btn-secondary">Explore All 26 Divisions</a>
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

/* ============================================================
   WRITE STATIC ROOT PAGES
   ============================================================ */
const localBusinessJsonLd = {
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": "https://scavex.in/#localbusiness",
  name: COMPANY.name,
  image: "https://scavex.in/assets/images/scavex-logo.png",
  url: "https://scavex.in/",
  telephone: COMPANY.phone,
  email: "contact@scavex.in",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1/272 B, Vijaya Nagar, Erippalayam",
    addressLocality: "Udumalpet",
    addressRegion: "Tamil Nadu",
    postalCode: "642126",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
  areaServed: ["Udumalpet", "Tiruppur", "Tamil Nadu", "India", "Worldwide"],
  parentOrganization: { "@id": "https://scavex.in/#organization" },
};

const homeFaqJsonLd = {
  "@type": "FAQPage",
  "@id": "https://scavex.in/#faq",
  mainEntity: HOME_FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

const homeOfferCatalogJsonLd = {
  "@type": "OfferCatalog",
  name: "Scavex Ventures 26 Business Divisions",
  url: "https://scavex.in/services",
  numberOfItems: TOTAL_SERVICE_PAGES,
  itemListElement: DIVISIONS.map((d, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: d.title,
    url: `https://scavex.in/services/${d.slug}`,
  })),
};

fs.writeFileSync(
  path.join(ROOT, "index.html"),
  renderDocument({
    title: `${COMPANY.name} | Versatile Multi-Vision Company | 26 Business Divisions`,
    description: COMPANY.heroDescription,
    keywords: [...CORE_BRAND_KEYWORDS, ...ARCHITECTURE_KEYWORDS].join(", "),
    canonicalPath: "/index.html",
    activePath: "/index.html",
    ogImage: "/assets/images/scavex-emblem.jpg",
    jsonLd: [localBusinessJsonLd, homeOfferCatalogJsonLd, homeFaqJsonLd],
    bodyHtml: homeBody,
    includeIntro: true,
  })
);

fs.writeFileSync(
  path.join(ROOT, "about.html"),
  renderDocument({
    title: `About Us & Leadership | Versatile Multi-Vision Company | ${COMPANY.shortName}`,
    description: `Learn about ${COMPANY.name}—a Versatile Multi-Vision Company founded by Mr. P. SenthilBalaji spanning 26 commercial divisions from Astrology to Artificial Intelligence.`,
    keywords: [...CORE_BRAND_KEYWORDS, ...ARCHITECTURE_KEYWORDS].join(", "),
    canonicalPath: "/about.html",
    activePath: "/about.html",
    ogImage: "/assets/images/about-corporate.jpg",
    jsonLd: [{ "@type": "AboutPage", name: `About ${COMPANY.name}`, url: "https://scavex.in/about" }, homeFaqJsonLd],
    bodyHtml: `
    <section class="section" style="background:#ffffff;">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="/index.html">Home</a></li><li aria-hidden="true">›</li><li aria-current="page">About Us</li></ol></nav>
        ${renderArchHead({ title: COMPANY.founder.name, actionHref: "/founder.html" })}

        <div class="about-showcase-card" style="padding:clamp(22px,4vw,40px);">
          <div class="founder-split" style="align-items:start;">
            <div>
              <div class="founder-portrait-frame" style="margin-bottom:18px;">
                <img class="founder-portrait-img" src="/assets/images/p-senthilbalaji-founder-ceo-scavex-ventures-india.jpg" alt="P. SenthilBalaji, Founder and CEO of Scavex Ventures India Private Limited, Udumalpet, Tamil Nadu" loading="lazy">
                <div class="founder-portrait-caption">
                  <strong>P. SenthilBalaji</strong>
                  <span>Founder &amp; CEO · Scavex Ventures India Pvt Ltd</span>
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
                <p style="font-size:0.75rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:var(--scavex-green-accessible);">Academic &amp; Traditional Foundation</p>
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

        <div class="split-grid" style="margin-top:34px;align-items:stretch;">
          <div class="info-panel">
            <span class="eyebrow-pill">Our Mission</span>
            <h3 style="margin-top:12px;font-family:var(--font-display);font-size:1.45rem;font-weight:700;">Versatile Multi-Vision Execution Across 26 Sectors</h3>
            <p style="margin-top:10px;color:var(--ink-body);">${esc(COMPANY.mission)}</p>
          </div>
          <div class="info-panel section-gold">
            <span class="eyebrow-pill is-gold">Our Vision</span>
            <h3 style="margin-top:12px;font-family:var(--font-display);font-size:1.45rem;font-weight:700;">Responsible Multi-Industry Growth</h3>
            <p style="margin-top:10px;color:var(--ink-body);">${esc(COMPANY.vision)}</p>
          </div>
        </div>

        <div class="brand-spotlight-card reveal" style="margin-top:34px;">
          <div>
            <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Corporate Governance &amp; Enabling Powers</span>
            <h3 style="margin:12px 0 8px;">Explore Our 11 Institutional Capabilities (Pillars 27–37)</h3>
            <p>Review Scavex's corporate partnerships, institutional banking mandates, intellectual property stewardship, M&amp;A frameworks, statutory compliance, and global branch offices—maintained cleanly apart from customer service divisions.</p>
          </div>
          <a href="/corporate/index.html" class="btn btn-primary">Open Corporate Governance Hub →</a>
        </div>

        <section style="margin-top:46px;" aria-labelledby="about-faq-heading">
          ${renderArchHead({ title: "Key Corporate Facts & FAQs", icon: "sparkles" })}
          <div id="about-faq-heading" class="faq-open-grid faq-stack reveal">
            ${HOME_FAQS.map(
              (faq, idx) => `
              <details class="faq-item-box faq-item" ${idx === 0 ? "open" : ""}>
                <summary>${esc(faq.q)}</summary>
                <div class="faq-answer"><p>${esc(faq.a)}</p></div>
              </details>`
            ).join("")}
          </div>
        </section>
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
    keywords: [...CORE_BRAND_KEYWORDS.slice(0, 10), ...JOSIYAR_KEYWORDS, ...FOUNDATION_KEYWORDS].join(", "),
    canonicalPath: "/initiatives.html",
    activePath: "/initiatives.html",
    bodyHtml: `
    <section class="section section-surface">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="/index.html">Home</a></li><li aria-hidden="true">›</li><li aria-current="page">Initiatives &amp; Brands</li></ol></nav>
        ${renderArchHead({ title: "Related Brands & Social Initiatives" })}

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
                <a href="https://www.scavexfoundation.org/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Visit Scavex Foundation ↗</a>
                <a href="/contact.html?division=government-schemes-and-development-support" class="btn btn-secondary btn-sm">Connect With Desk</a>
              </div>
            </div>
          </article>

          <article class="info-panel section-gold split-grid" style="padding:26px;">
            <div class="media-frame-inner" style="border-radius:12px;overflow:hidden;">
              <img src="/assets/images/divisions/spirituality.jpg" alt="Serene temple lamp representing Josiyar.in astrology and spiritual services">
            </div>
            <div>
              <span class="eyebrow-pill is-gold">Astrology &amp; Spiritual Services Brand</span>
              <h3 style="margin-top:12px;font-family:var(--font-display);font-size:1.75rem;font-weight:700;">Josiyar.in</h3>
              <p style="margin-top:10px;color:var(--ink-body);">
                A dedicated brand, website, and mobile application operated under Scavex Ventures India Private Limited subject to applicable laws—offering Vedic astrology consultations, horoscope generation, and related spiritual services.
              </p>
              <div style="margin-top:18px;display:flex;flex-wrap:wrap;gap:10px;">
                <a href="https://josiyar.in/" target="_blank" rel="noopener noreferrer" class="btn btn-dark-ink btn-sm">Visit Josiyar.in ↗</a>
                <a href="/services/josiyar-in-astrology-and-spiritual-platform/index.html" class="btn btn-secondary btn-sm">View Platform Page</a>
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
      "Contact Scavex Ventures India Private Limited at Udumalpet, Tamil Nadu or submit an enquiry categorised across all 26 business divisions and corporate governance pillars.",
    keywords: [...CORE_BRAND_KEYWORDS, "Scavex contact Udumalpet", "Scavex Coimbatore region services", "single-window business partner India"].join(", "),
    canonicalPath: "/contact.html",
    activePath: "/contact.html",
    ogImage: "/assets/images/hero/infrastructure.jpg",
    jsonLd: [{ "@type": "ContactPage", name: `Contact ${COMPANY.name}`, url: "https://scavex.in/contact" }, localBusinessJsonLd],
    bodyHtml: `
    <section class="section section-surface">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="/index.html">Home</a></li><li aria-hidden="true">›</li><li aria-current="page">Contact Us</li></ol></nav>
        ${renderArchHead({ title: "Contact Scavex Ventures" })}

        <div class="split-grid" style="align-items:start;">
          <div style="display:flex;flex-direction:column;gap:18px;">
            <div class="info-panel">
              <h3 style="font-family:var(--font-display);font-size:1.35rem;font-weight:700;">${esc(COMPANY.name)}</h3>
              <p style="font-size:0.75rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:var(--scavex-green-accessible);margin-top:4px;">Registered Corporate Office</p>
              <ul style="margin-top:18px;display:flex;flex-direction:column;gap:14px;font-size:0.94rem;color:var(--ink-body);">
                <li><strong>Address:</strong><br>${esc(COMPANY.address)}</li>
                <li><strong>Phone:</strong><br><a href="${esc(COMPANY.phoneHref)}" style="font-weight:700;color:var(--scavex-green-accessible);">${esc(COMPANY.phone)}</a></li>
                <li><strong>Official Emails:</strong><br>${COMPANY.emails.map((em) => `<a href="mailto:${esc(em)}" style="font-weight:700;color:var(--scavex-green-accessible);">${esc(em)}</a>`).join("<br>")}</li>
                <li><strong>Business Hours:</strong><br>${esc(COMPANY.hours)}</li>
              </ul>
            </div>
            <div class="disclaimer-box">
              Direct correspondence is routed according to your required business division or corporate desk. Avoid sharing sensitive banking credentials in initial communications.
            </div>
          </div>

          <div class="info-panel" style="padding:clamp(22px,4vw,34px);display:flex;flex-direction:column;gap:20px;">
            <div>
              <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Guided Service Enquiry</span>
              <h3 style="margin-top:10px;font-size:clamp(1.02rem,1.6vw,1.26rem);">Select Your Required Service &amp; Submit Enquiry</h3>
              <p style="margin-top:8px;font-size:0.93rem;line-height:1.65;color:var(--ink-body);">
                Choose the exact business division, subcategory, and specialist service below so your enquiry reaches the right desk immediately.
              </p>
            </div>

            <form id="scavex-contact-form" novalidate>
              <fieldset style="border:1px solid #d8e7dc;border-radius:16px;padding:16px;background:#fafdfb;margin-bottom:18px;">
                <legend style="padding:0 8px;font-size:0.78rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:var(--scavex-green-accessible);">1. Service / Division Selection</legend>

                <div class="contact-scope-tabs" role="radiogroup" aria-label="Enquiry Category Scope">
                  <label class="contact-scope-label">
                    <input type="radio" name="enquiryScope" value="service" checked>
                    <span>Commercial Services (01–26)</span>
                  </label>
                  <label class="contact-scope-label">
                    <input type="radio" name="enquiryScope" value="corporate">
                    <span>Corporate Pillars (27–37)</span>
                  </label>
                  <label class="contact-scope-label">
                    <input type="radio" name="enquiryScope" value="general">
                    <span>General Corporate</span>
                  </label>
                </div>

                <div id="contact-service-pickers">
                  <div class="scavex-form-group">
                    <label for="contact-division" class="scavex-label">Business Division <span aria-hidden="true">*</span></label>
                    <select id="contact-division" name="division" class="scavex-select" required>
                      <option value="">Choose a business division (01–26)...</option>
                      ${DIVISIONS.map((d) => `<option value="${esc(d.slug)}">${esc(d.number)}. ${esc(d.title)}</option>`).join("")}
                    </select>
                    <span id="err-division" class="field-error" hidden></span>
                  </div>

                  <div class="contact-form-grid-2">
                    <div class="scavex-form-group">
                      <label for="contact-subcategory" class="scavex-label">Subcategory</label>
                      <select id="contact-subcategory" name="subcategory" class="scavex-select">
                        <option value="">All / Entire Division</option>
                      </select>
                    </div>
                    <div class="scavex-form-group">
                      <label for="contact-service-item" class="scavex-label">Specific Service</label>
                      <select id="contact-service-item" name="service" class="scavex-select">
                        <option value="">General Enquiry in Selection</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div id="contact-corporate-pickers" hidden>
                  <div class="contact-form-grid-2">
                    <div class="scavex-form-group">
                      <label for="contact-corp-pillar" class="scavex-label">Corporate Governance Pillar (27–37) <span aria-hidden="true">*</span></label>
                      <select id="contact-corp-pillar" class="scavex-select">
                        <option value="">Choose a corporate pillar (27–37)...</option>
                        ${CORPORATE_CATEGORIES.map((c) => `<option value="${esc(c.slug)}">${esc(c.number)}. ${esc(c.title)}</option>`).join("")}
                      </select>
                    </div>
                    <div class="scavex-form-group">
                      <label for="contact-corp-mandate" class="scavex-label">Governance Mandate</label>
                      <select id="contact-corp-mandate" class="scavex-select">
                        <option value="">General Pillar Discussion</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div id="contact-selected-banner" class="selected-svc-banner" hidden>
                  <div>
                    <span style="font-size:0.7rem;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:var(--scavex-green-accessible);">Selected Routing</span>
                    <p id="contact-selected-summary" style="font-weight:700;color:var(--ink-primary);font-size:0.9rem;margin-top:2px;"></p>
                  </div>
                  <a id="contact-selected-link" href="/services" class="btn btn-mint btn-sm">Review Page →</a>
                </div>
              </fieldset>

              <fieldset style="border:1px solid #d8e7dc;border-radius:16px;padding:16px;background:#ffffff;margin-bottom:18px;">
                <legend style="padding:0 8px;font-size:0.78rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:var(--scavex-green-accessible);">2. Your Contact Details</legend>

                <div class="contact-form-grid-2">
                  <div class="scavex-form-group">
                    <label for="contact-name" class="scavex-label">Full Name <span aria-hidden="true">*</span></label>
                    <input id="contact-name" name="name" type="text" class="scavex-field" autocomplete="name" required minlength="2" maxlength="120" aria-describedby="err-name" placeholder="Your full name">
                    <span id="err-name" class="field-error" hidden></span>
                  </div>
                  <div class="scavex-form-group">
                    <label for="contact-phone" class="scavex-label">Phone / WhatsApp <span aria-hidden="true">*</span></label>
                    <input id="contact-phone" name="phone" type="tel" class="scavex-field" autocomplete="tel" required minlength="7" maxlength="20" aria-describedby="err-phone" placeholder="+91 98765 43210">
                    <span id="err-phone" class="field-error" hidden></span>
                  </div>
                </div>

                <div class="contact-form-grid-2">
                  <div class="scavex-form-group">
                    <label for="contact-email" class="scavex-label">Email Address <span aria-hidden="true">*</span></label>
                    <input id="contact-email" name="email" type="email" class="scavex-field" autocomplete="email" autocorrect="off" autocapitalize="none" spellcheck="false" required maxlength="180" aria-describedby="err-email" placeholder="you@company.com">
                    <span id="err-email" class="field-error" hidden></span>
                  </div>
                  <div class="scavex-form-group">
                    <label for="contact-subject" class="scavex-label">Enquiry Subject <span aria-hidden="true">*</span></label>
                    <input id="contact-subject" name="subject" type="text" class="scavex-field" required minlength="3" maxlength="200" aria-describedby="err-subject" placeholder="Brief topic of enquiry">
                    <span id="err-subject" class="field-error" hidden></span>
                  </div>
                </div>

                <div class="scavex-form-group" style="margin-bottom:0;">
                  <label for="contact-message" class="scavex-label">Requirement / Project Brief <span aria-hidden="true">*</span></label>
                  <textarea id="contact-message" name="message" class="scavex-field" rows="4" required minlength="10" maxlength="3000" aria-describedby="err-message" placeholder="Share your goals, timeline, location, or specific requirements..."></textarea>
                  <span id="err-message" class="field-error" hidden></span>
                </div>

                <div class="visually-hidden" aria-hidden="true">
                  <label for="contact-website">Leave blank</label>
                  <input id="contact-website" name="website" type="text" tabindex="-1" autocomplete="off">
                </div>
              </fieldset>

              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
                <button id="contact-submit-btn" type="submit" class="btn btn-primary">
                  Submit Service Enquiry <span class="btn-arrow" aria-hidden="true">→</span>
                </button>
                <span style="font-size:0.78rem;color:var(--ink-muted);">Or call <a href="${esc(COMPANY.phoneHref)}" style="font-weight:700;color:var(--scavex-green-accessible);">${esc(COMPANY.phone)}</a></span>
              </div>

              <div id="contact-form-status" class="form-status-card" role="status" aria-live="polite" hidden></div>
            </form>

            <div style="padding-top:16px;border-top:1px solid #e4eee6;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">
              <div class="contact-capsule">
                <div>
                  <p style="font-size:0.7rem;font-weight:800;text-transform:uppercase;color:var(--ink-muted);">Direct Telephone</p>
                  <p style="font-weight:700;color:var(--ink-primary);margin-top:2px;">${esc(COMPANY.phone)}</p>
                </div>
                <a href="${esc(COMPANY.phoneHref)}" class="btn btn-mint btn-sm">Call →</a>
              </div>
              <div class="contact-capsule">
                <div>
                  <p style="font-size:0.7rem;font-weight:800;text-transform:uppercase;color:var(--ink-muted);">Business Email</p>
                  <p style="font-weight:700;color:var(--ink-primary);margin-top:2px;">contact@scavex.in</p>
                </div>
                <a href="mailto:contact@scavex.in?subject=Business%20Enquiry%20-%20Scavex%20Ventures" class="btn btn-secondary btn-sm">Email →</a>
              </div>
            </div>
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
        ${renderArchHead({ title: "Privacy Policy" })}
        <div class="info-panel" style="display:flex;flex-direction:column;gap:16px;color:var(--ink-body);">
          <p><strong>1. Information Collected:</strong> Business correspondence details shared directly via our official email addresses or corporate phone channels are used solely to respond to your enquiry.</p>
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
        ${renderArchHead({ title: "Terms & Conditions" })}
        <div class="info-panel" style="display:flex;flex-direction:column;gap:16px;color:var(--ink-body);">
          <p><strong>1. Informational Scope:</strong> This website describes the corporate structure, 26 commercial divisions, and 11 corporate capabilities of ${esc(COMPANY.name)}. Content here does not constitute a binding commercial offer or regulated financial solicitation.</p>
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
    description: "Sector-specific legal and regulatory disclaimers across all 26 Scavex divisions and 11 corporate governance pillars.",
    canonicalPath: "/disclaimer.html",
    activePath: "/disclaimer.html",
    bodyHtml: `
    <section class="section" style="background:#ffffff;">
      <div class="container-narrow">
        <nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="/index.html">Home</a></li><li aria-hidden="true">›</li><li aria-current="page">Legal Disclaimer</li></ol></nav>
        ${renderArchHead({ title: "General & Sector Disclaimers" })}
        <div class="disclaimer-box" style="margin-bottom:22px;background:var(--bg-mint);border-color:#cde3d3;">
          <strong>General Distinction:</strong> ${esc(COMPANY.generalDisclaimer)}
        </div>
        <div style="display:flex;flex-direction:column;gap:14px;">
          ${DIVISIONS.map(
            (d) => `
            <div class="disclaimer-box">
              <p style="font-weight:700;color:var(--ink-primary);">Division ${esc(d.number)}: ${esc(d.title)}</p>
              <p style="margin-top:6px;">${esc(d.disclaimer)}</p>
            </div>`
          ).join("")}
        </div>
      </div>
    </section>`,
  })
);

const FOUNDER_FAQS = [
  {
    q: "Who is P. SenthilBalaji (SenthilBalaji P / P Senthil Balaji / Senthil Balaji P)?",
    a: "P. SenthilBalaji (also written SenthilBalaji P, P Senthil Balaji, Senthil Balaji P, and P. Senthil Balaji) is the Founder and CEO of Scavex Ventures India Private Limited, a privately held, non-government company limited by shares, incorporated on 16 December 2020 and registered with RoC Coimbatore at Udumalpet, Tamil Nadu.",
  },
  {
    q: "What is the verified scale, revenue, and structure of Scavex Ventures India Private Limited led by P. SenthilBalaji?",
    a: "Under Founder and CEO P. SenthilBalaji, Scavex Ventures India Private Limited operates as a Versatile Multi-Vision Company with verified revenue of more than ₹10 crores, structured across 26 commercial business divisions, 116 subcategories, 312+ individual services, and 11 corporate governance pillars (Sections 27–37).",
  },
  {
    q: "Where is P. SenthilBalaji based and under which RoC jurisdiction is his company registered?",
    a: "P. SenthilBalaji is based in Udumalpet, Tiruppur District, Tamil Nadu, India (1/272 B, Vijaya Nagar, Erippalayam, Udumalpet 642126), and Scavex Ventures India Private Limited is registered with the Registrar of Companies (RoC) Coimbatore.",
  },
  {
    q: "How is P. SenthilBalaji connected to Josiyar.in and Scavex Uplift India Foundation?",
    a: "P. SenthilBalaji leads Josiyar.in (https://josiyar.in/), Scavex's dedicated digital Vedic astrology and spiritual advisory platform, and guides Scavex Uplift India Foundation (https://www.scavexfoundation.org/), a separate social and entrepreneurship upliftment initiative in Tamil Nadu and across India.",
  },
  {
    q: "What is P. SenthilBalaji's engineering and maritime background?",
    a: "P. SenthilBalaji holds a graduation in Mechanical Engineering and Shipbuilding & Naval Architecture coursework, worked as a Design Engineer at Vik-Sandvik Ship Design Consultant (Wartsila), and served as Owner's Representative on the Government of India oceanographic research vessel RV Sindhu Sadhana (IMO 9608855).",
  },
  {
    q: "How can businesses, partners, or media contact P. SenthilBalaji's office?",
    a: "Official corporate, media, and partnership enquiries for P. SenthilBalaji and Scavex Ventures India Private Limited can be submitted via https://scavex.in/contact, by calling +91 93630 65266 (Mon–Fri, 8:00 AM – 5:00 PM IST), or by emailing contact@scavex.in or support@scavex.in.",
  },
];

const founderJsonLd = [
  {
    "@type": "ProfilePage",
    "@id": "https://scavex.in/founder#profilepage",
    name: "P. SenthilBalaji — Founder & CEO of Scavex Ventures India Private Limited",
    url: "https://scavex.in/founder",
    mainEntity: { "@id": "https://scavex.in/#founder" },
  },
  {
    "@type": "FAQPage",
    "@id": "https://scavex.in/founder#faq",
    mainEntity: FOUNDER_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

fs.writeFileSync(
  path.join(ROOT, "founder.html"),
  renderDocument({
    title: `P. SenthilBalaji | Founder & CEO, Scavex Ventures India Private Limited | Udumalpet`,
    description:
      "P. SenthilBalaji (SenthilBalaji P, P Senthil Balaji, Senthil Balaji P) is the Founder and CEO of Scavex Ventures India Private Limited, a privately held non-government company limited by shares incorporated 16 December 2020 (RoC Coimbatore) at Udumalpet, Tamil Nadu.",
    keywords: [
      ...FOUNDER_CLUSTER_1_NAMES,
      ...FOUNDER_CLUSTER_2_SCAVEX.slice(0, 25),
      ...FOUNDER_CLUSTER_3_GEOGRAPHY.slice(0, 25),
      ...FOUNDER_CLUSTER_4_SCALE.slice(0, 20),
      ...FOUNDER_CLUSTER_5_INITIATIVES.slice(0, 20),
      ...FOUNDER_CLUSTER_7_KNOWLEDGE.slice(0, 20),
    ].join(", "),
    canonicalPath: "/founder.html",
    activePath: "/founder.html",
    ogImage: "/assets/images/p-senthilbalaji-founder-ceo-scavex-ventures-india.jpg",
    jsonLd: founderJsonLd,
    bodyHtml: `
    <section class="hero-light-modern founder-page-hero">
      <div class="hero-light-bg" aria-hidden="true">
        <div class="hero-light-grid"></div>
      </div>
      <div class="container founder-exec-grid" style="position:relative;z-index:2;">
        <div class="founder-exec-media">
          <div class="founder-exec-portrait-box">
            <img class="founder-exec-img" src="/assets/images/p-senthilbalaji-founder-ceo-scavex-ventures-india.jpg" alt="P. SenthilBalaji, Founder and CEO of Scavex Ventures India Private Limited, Udumalpet, Tamil Nadu" fetchpriority="high">
          </div>
          <div class="founder-exec-nameplate">
            <strong>P. SenthilBalaji</strong>
            <span>Founder &amp; CEO</span>
            <small>Scavex Ventures India Private Limited · Udumalpet, TN</small>
          </div>
        </div>

        <div class="founder-exec-content">
          <nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="/index.html">Home</a></li><li aria-hidden="true">›</li><li><a href="/about.html">About Us</a></li><li aria-hidden="true">›</li><li aria-current="page">P. SenthilBalaji — Founder &amp; CEO</li></ol></nav>
          <div class="founder-role-pills">
            <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Canonical Executive Profile</span>
            <span class="eyebrow-pill is-gold">RoC Coimbatore · Incorporated 16 Dec 2020</span>
          </div>
          <div class="scavex-h1-box">
            <h1 class="hero-title">P. SenthilBalaji</h1>
          </div>
          <p class="hero-subtitle-accent">Founder &amp; CEO — ${esc(COMPANY.name)}</p>
          <p class="hero-desc">
            <strong>P. SenthilBalaji</strong> (also written <em>SenthilBalaji P</em>, <em>P Senthil Balaji</em>, <em>Senthil Balaji P</em>, and <em>P. Senthil Balaji</em>) is the Founder and CEO of <strong>Scavex Ventures India Private Limited</strong>, a privately held, non-government company limited by shares, incorporated on 16 December 2020 and registered with RoC Coimbatore at Udumalpet, Tamil Nadu. Leading a Versatile Multi-Vision Company with verified revenue of more than ₹10 crores across 26 commercial divisions, 116 subcategories, 312+ services, and 11 corporate governance pillars, he also stewards <strong>Josiyar.in</strong> and <strong>Scavex Uplift India Foundation</strong>.
          </p>

          <div class="founder-quad-grid">
            <div class="founder-quad-item">
              <span class="founder-fact-icon" aria-hidden="true">🏛</span>
              <div><small>Corporate Entity</small><strong>RoC Coimbatore · 16 Dec 2020</strong></div>
            </div>
            <div class="founder-quad-item">
              <span class="founder-fact-icon" aria-hidden="true">📈</span>
              <div><small>Verified Scale</small><strong>&gt; ₹10 Cr Revenue · 26 Divisions</strong></div>
            </div>
            <div class="founder-quad-item">
              <span class="founder-fact-icon" aria-hidden="true">⚓</span>
              <div><small>Engineering Lineage</small><strong>Vik-Sandvik · RV Sindhu Sadhana</strong></div>
            </div>
            <div class="founder-quad-item">
              <span class="founder-fact-icon" aria-hidden="true">★</span>
              <div><small>Digital &amp; Social Initiatives</small><strong>Josiyar.in · Scavex Uplift Foundation</strong></div>
            </div>
          </div>

          <div class="founder-home-actions">
            <a href="/services/astrology-spirituality-and-wellness/astrology/vedic-astrology.html" class="btn btn-gold">Consult on Astrology &amp; Vasthu →</a>
            <a href="/index.html#what-we-offer" class="btn btn-primary">Explore 26 Divisions</a>
            <a href="/contact.html?division=general-corporate" class="btn btn-secondary">Contact Desk</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="background:#ffffff;">
      <div class="container">
        ${renderArchHead({ title: "Verified Entity Facts & Name Variants", actionHref: "/about.html", icon: "briefcase" })}
        <div class="spec-matrix-card reveal" style="margin-top:0;margin-bottom:32px;">
          <div class="spec-table-scroll">
            <table class="spec-table">
              <tbody>
                <tr><th scope="row">Canonical Display Name</th><td><strong>P. SenthilBalaji</strong></td></tr>
                <tr><th scope="row">Recognised Name Variants</th><td>SenthilBalaji P · P Senthil Balaji · Senthil Balaji P · P. Senthil Balaji</td></tr>
                <tr><th scope="row">Role &amp; Organization</th><td>Founder &amp; CEO, Scavex Ventures India Private Limited (Versatile Multi-Vision Company)</td></tr>
                <tr><th scope="row">Legal Classification &amp; Registry</th><td>Privately held, non-government company limited by shares · Incorporated 16 December 2020 · RoC Coimbatore</td></tr>
                <tr><th scope="row">Headquarters &amp; Region</th><td>1/272 B, Vijaya Nagar, Erippalayam, Udumalpet, Tiruppur dt. 642126, Tamil Nadu, India (Coimbatore Region)</td></tr>
                <tr><th scope="row">Verified Scale &amp; Portfolio</th><td>Verified revenue &gt; ₹10 crores · 26 commercial business divisions · 116 subcategories · 312+ services · 11 corporate governance pillars</td></tr>
                <tr><th scope="row">Associated Initiatives</th><td><a href="https://josiyar.in/" target="_blank" rel="noopener noreferrer" style="color:var(--scavex-green-accessible);font-weight:700;">Josiyar.in</a> (Digital Astrology &amp; Spiritual Platform) · <a href="https://www.scavexfoundation.org/" target="_blank" rel="noopener noreferrer" style="color:var(--scavex-green-accessible);font-weight:700;">Scavex Uplift India Foundation</a> (Social &amp; Entrepreneurship Initiative)</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        ${renderArchHead({ title: "Engineering Precision & Astrological Wisdom", actionHref: "/services/astrology-spirituality-and-wellness/index.html", icon: "sparkles" })}
        <div class="founder-dual-pillars reveal">
          <article class="founder-pillar-card">
            <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Maritime &amp; Industrial Discipline</span>
            <h3>Naval Architecture &amp; Corporate Structuring</h3>
            <p>Drawing upon his Mechanical Engineering graduation, Shipbuilding &amp; Naval Architecture training, ship design tenure at Vik-Sandvik (Wartsila), and Owner’s Representative service for the Government of India research vessel <em>Sindhu Sadhana</em> (IMO 9608855), P. SenthilBalaji brings disciplined engineering precision to consulting, construction, trading, and maritime supervision across Scavex Ventures' 26 divisions.</p>
          </article>
          <article class="founder-pillar-card is-gold-pillar">
            <span class="eyebrow-pill is-gold">Vedic Astrology &amp; Cultural Guidance</span>
            <h3>Accomplished Astrologer &amp; Josiyar.in Steward</h3>
            <p>Deeply versed in classical Vedic astrology, birth-chart horoscope interpretation, numerology, palmistry, prashanam, and Vasthu Shastra, P. SenthilBalaji is known for thoughtful, compassionate, and clear consultations that help individuals and decision-makers find calm clarity—supported digitally through <strong>Josiyar.in</strong>.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section section-slate">
      <div class="container">
        ${renderArchHead({ title: "Verified Career & Leadership Pillars", actionHref: "/about.html" })}
        <div class="sub-creative-slider">
          <article class="stage-slide-card reveal">
            <span class="stage-slide-num">01 · Academic Foundation</span>
            <h4>Mechanical Engineering &amp; Naval Architecture</h4>
            <p>Graduated in Mechanical Engineering and completed specialised Shipbuilding &amp; Naval Architecture training, establishing technical rigour across engineering divisions.</p>
          </article>
          <article class="stage-slide-card reveal">
            <span class="stage-slide-num">02 · Ship Design &amp; Vessel Delivery</span>
            <h4>Vik-Sandvik &amp; RV Sindhu Sadhana</h4>
            <p>Performed as Design Engineer at Vik-Sandvik (Wartsila), and served as Owner’s Representative for the Government of India (NIO Goa) research vessel <em>Sindhu Sadhana</em> (IMO 9608855).</p>
          </article>
          <article class="stage-slide-card reveal">
            <span class="stage-slide-num">03 · Astrology &amp; Multi-Sector Practice</span>
            <h4>Vedic Astrologer &amp; CRM Business Solution (2017)</h4>
            <p>Combined active Vedic astrology, horoscope, and Vasthu advisory with entrepreneurial delivery across Spirituality, Politics, Cinema, and Sports through CRM Business Solution &amp; Traders founded in 2017.</p>
          </article>
          <article class="stage-slide-card reveal">
            <span class="stage-slide-num">04 · Enterprise Platform (2020–Present)</span>
            <h4>Scavex Ventures &amp; Josiyar.in</h4>
            <p>Incorporated Scavex Ventures India Private Limited on December 16, 2020 in Udumalpet, Tamil Nadu (RoC Coimbatore)—uniting 26 commercial divisions, 11 governance pillars, Scavex Uplift India Foundation, and Josiyar.in.</p>
          </article>
        </div>

        <section style="margin-top:44px;" aria-labelledby="founder-faq-heading">
          ${renderArchHead({ title: "Founder & CEO Frequently Asked Questions", icon: "sparkles" })}
          <div id="founder-faq-heading" class="faq-open-grid faq-stack reveal">
            ${FOUNDER_FAQS.map(
              (fq, idx) => `
              <details class="faq-item-box faq-item" ${idx === 0 ? "open" : ""}>
                <summary>${esc(fq.q)}</summary>
                <div class="faq-answer"><p>${esc(fq.a)}</p></div>
              </details>`
            ).join("")}
          </div>
        </section>
      </div>
    </section>`,
  })
);

/* ============================================================
   EMIT ALL 26 DIVISIONS + 65 SUBCATEGORIES + 182 SERVICE PAGES
   ============================================================ */
const sitemapEntries = [
  { path: "/index.html", image: "/assets/images/scavex-emblem.jpg", title: COMPANY.name, priority: "1.0", changefreq: "weekly" },
  { path: "/services/index.html", image: "/assets/images/divisions/consulting.jpg", title: "All 26 Scavex Business Divisions & 312 Services", priority: "0.95", changefreq: "weekly" },
  { path: "/about.html", image: "/assets/images/about-corporate.jpg", title: `About ${COMPANY.name}`, priority: "0.85", changefreq: "monthly" },
  { path: "/founder.html", image: "/assets/images/p-senthilbalaji-founder-ceo-scavex-ventures-india.jpg", title: "P. SenthilBalaji — Founder & CEO, Scavex Ventures India Private Limited", priority: "0.90", changefreq: "monthly" },
  { path: "/initiatives.html", image: "/assets/images/divisions/social.jpg", title: "Scavex Uplift India Foundation & Josiyar.in", priority: "0.80", changefreq: "monthly" },
  { path: "/contact.html", image: "/assets/images/hero/infrastructure.jpg", title: `Contact ${COMPANY.shortName}`, priority: "0.85", changefreq: "monthly" },
  { path: "/corporate/index.html", image: "/assets/images/about-corporate.jpg", title: "Corporate Capabilities & Governance (27–37)", priority: "0.80", changefreq: "monthly" },
  { path: "/privacy-policy.html", image: "/assets/images/scavex-logo.png", title: "Privacy Policy", priority: "0.40", changefreq: "yearly" },
  { path: "/terms.html", image: "/assets/images/scavex-logo.png", title: "Terms & Conditions", priority: "0.40", changefreq: "yearly" },
  { path: "/disclaimer.html", image: "/assets/images/scavex-logo.png", title: "Legal Disclaimer", priority: "0.50", changefreq: "yearly" },
];

fs.writeFileSync(
  path.join(SERVICES_DIR, "index.html"),
  renderDocument({
    title: `All 26 Business Divisions & ${TOTAL_SERVICE_PAGES} Services | ${COMPANY.name}`,
    description: `Complete services directory for ${COMPANY.name} across ${DIVISIONS.length} business divisions, ${TOTAL_SUBCATEGORIES} subcategories, and ${TOTAL_SERVICE_PAGES} specialist services.`,
    keywords: [...CORE_BRAND_KEYWORDS, ...ARCHITECTURE_KEYWORDS].join(", "),
    ogImage: "/assets/images/divisions/consulting.jpg",
    canonicalPath: "/services/index.html",
    activePath: "/services/index.html",
    bodyHtml: renderServicesDirectoryPage(DIVISIONS, renderHomeMainServicesSection()),
    jsonLd: {
      "@type": "CollectionPage",
      name: `All Business Services — ${COMPANY.name}`,
      url: "https://scavex.in/services",
      description: `Comprehensive directory covering ${DIVISIONS.length} commercial business divisions and ${TOTAL_SERVICE_PAGES} services.`,
      mainEntity: {
        "@type": "OfferCatalog",
        name: "Scavex Ventures 26 Business Divisions",
        numberOfItems: TOTAL_SERVICE_PAGES,
      },
    },
  })
);

for (const div of DIVISIONS) {
  const divDir = path.join(SERVICES_DIR, div.slug);
  fs.mkdirSync(divDir, { recursive: true });
  const divCanonical = `/services/${div.slug}/index.html`;
  sitemapEntries.push({ path: divCanonical, image: div.image, title: div.title, priority: "0.90", changefreq: "weekly" });

  const divKw = getDivisionKeywordList(div.number);

  fs.writeFileSync(
    path.join(divDir, "index.html"),
    renderDocument({
      title: `${div.title} | Division ${div.number} | ${COMPANY.shortName}`,
      description: `${div.summary} Explore all ${div.subcategories.length} subcategories under ${div.title} at Scavex Ventures India Pvt Ltd.`,
      keywords: [div.title, div.shortTitle, ...div.subcategories.map((s) => s.title), ...divKw].join(", "),
      ogImage: div.image,
      canonicalPath: divCanonical,
      activePath: divCanonical,
      bodyHtml: renderDivisionPage(div, DIVISIONS),
      jsonLd: {
        "@type": "Service",
        name: div.title,
        serviceType: div.groupLabel,
        keywords: divKw.join(", "),
        description: div.summary,
        url: `https://scavex.in/services/${div.slug}`,
        provider: { "@id": "https://scavex.in/#organization" },
        areaServed: ["Udumalpet", "Coimbatore", "Tamil Nadu", "India", "Worldwide"],
      },
    })
  );

  for (const sub of div.subcategories) {
    const subDir = path.join(divDir, sub.slug);
    fs.mkdirSync(subDir, { recursive: true });
    const subCanonical = `/services/${div.slug}/${sub.slug}/index.html`;
    sitemapEntries.push({ path: subCanonical, image: sub.image, title: `${sub.title} — ${div.shortTitle}`, priority: "0.80", changefreq: "weekly" });

    fs.writeFileSync(
      path.join(subDir, "index.html"),
      renderDocument({
        title: `${sub.title} | ${div.shortTitle} | ${COMPANY.shortName}`,
        description: `${sub.summary} Access ${sub.items.length} detailed specialist service pages inside ${sub.title}.`,
        keywords: [sub.title, div.shortTitle, ...sub.items.map((i) => i.title), ...divKw].join(", "),
        ogImage: sub.image,
        canonicalPath: subCanonical,
        activePath: subCanonical,
        bodyHtml: renderSubcategoryPage(div, sub),
        jsonLd: {
          "@type": "Service",
          name: sub.title,
          serviceType: div.title,
          keywords: divKw.join(", "),
          description: sub.summary,
          url: `https://scavex.in/services/${div.slug}/${sub.slug}`,
          provider: { "@id": "https://scavex.in/#organization" },
          areaServed: ["Udumalpet", "Coimbatore", "Tamil Nadu", "India", "Worldwide"],
        },
      })
    );

    sub.items.forEach((item, idx) => {
      const itemCanonical = `/services/${div.slug}/${sub.slug}/${item.slug}.html`;
      sitemapEntries.push({ path: itemCanonical, image: item.image, title: `${item.title} | ${div.shortTitle}`, priority: "0.75", changefreq: "monthly" });
      const itemFaqJsonLd =
        Array.isArray(item.faqs) && item.faqs.length > 0
          ? {
              "@type": "FAQPage",
              mainEntity: item.faqs.map((fq) => ({
                "@type": "Question",
                name: fq.q,
                acceptedAnswer: { "@type": "Answer", text: fq.a },
              })),
            }
          : null;
      fs.writeFileSync(
        path.join(subDir, `${item.slug}.html`),
        renderDocument({
          title: `${item.title} | ${sub.title} | ${COMPANY.shortName}`,
          description: item.summary,
          keywords: [item.title, sub.title, div.title, item.modeLabel, ...divKw].join(", "),
          ogImage: item.image,
          canonicalPath: itemCanonical,
          activePath: itemCanonical,
          bodyHtml: renderServiceDetailPage(div, sub, item, idx),
          jsonLd: [
            {
              "@type": "Service",
              name: item.title,
              serviceType: sub.title,
              category: div.title,
              keywords: divKw.join(", "),
              description: item.whatItMeans,
              url: `https://scavex.in/services/${div.slug}/${sub.slug}/${item.slug}`,
              provider: { "@id": "https://scavex.in/#organization" },
              areaServed: ["Udumalpet", "Coimbatore", "Tamil Nadu", "India", "Worldwide"],
            },
            itemFaqJsonLd,
          ],
        })
      );
    });
  }
}

/* ============================================================
   EMIT PART 2: CORPORATE HUB + 11 CATEGORIES + 39 ITEM PAGES
   ============================================================ */
fs.writeFileSync(
  path.join(CORPORATE_DIR, "index.html"),
  renderDocument({
    title: `Corporate Capabilities & Governance (Pillars 27–37) | ${COMPANY.name}`,
    description:
      "Institutional governance, joint ventures, corporate banking, asset ownership, IP, M&A, CSR, legal compliance, and global branch capabilities of Scavex Ventures India Private Limited.",
    keywords: [
      "Scavex 11 corporate governance pillars",
      "Scavex governance charter",
      "corporate management consulting",
      "organizational governance India",
      "board governance frameworks",
      ...CORE_BRAND_KEYWORDS,
      ...ARCHITECTURE_KEYWORDS,
    ].join(", "),
    ogImage: "/assets/images/about-corporate.jpg",
    canonicalPath: "/corporate/index.html",
    activePath: "/corporate/index.html",
    jsonLd: {
      "@type": "CollectionPage",
      name: `Corporate Governance & Capabilities (27–37) — ${COMPANY.name}`,
      url: "https://scavex.in/corporate",
    },
    bodyHtml: renderCorporateHubPage(CORPORATE_CATEGORIES),
  })
);

for (const cat of CORPORATE_CATEGORIES) {
  const catDir = path.join(CORPORATE_DIR, cat.slug);
  fs.mkdirSync(catDir, { recursive: true });
  const catCanonical = `/corporate/${cat.slug}/index.html`;
  sitemapEntries.push({ path: catCanonical, image: cat.image, title: cat.title, priority: "0.70", changefreq: "monthly" });

  fs.writeFileSync(
    path.join(catDir, "index.html"),
    renderDocument({
      title: `${cat.title} | Corporate Pillar ${cat.number} | ${COMPANY.shortName}`,
      description: cat.summary,
      keywords: [cat.title, ...cat.items.map((i) => i.title), "Scavex 11 corporate governance pillars", "Scavex governance charter", ...CORE_BRAND_KEYWORDS].join(", "),
      ogImage: cat.image,
      canonicalPath: catCanonical,
      activePath: catCanonical,
      bodyHtml: renderCorporateCategoryPage(cat, CORPORATE_CATEGORIES),
    })
  );

  for (const item of cat.items) {
    const itemCanonical = `/corporate/${cat.slug}/${item.slug}.html`;
    sitemapEntries.push({ path: itemCanonical, image: item.image, title: `${item.title} | ${cat.shortTitle}`, priority: "0.65", changefreq: "monthly" });
    fs.writeFileSync(
      path.join(catDir, `${item.slug}.html`),
      renderDocument({
        title: `${item.title} | ${cat.shortTitle} | ${COMPANY.shortName}`,
        description: item.summary,
        keywords: [item.title, cat.title, "Scavex 11 corporate governance pillars", "Scavex governance charter", ...CORE_BRAND_KEYWORDS].join(", "),
        ogImage: item.image,
        canonicalPath: itemCanonical,
        activePath: itemCanonical,
        bodyHtml: renderCorporateItemPage(cat, item),
      })
    );
  }
}

/* ============================================================
   404 PAGE, IMAGE SITEMAP, ROBOTS.TXT, LLMS.TXT, MANIFEST & SECURITY.TXT
   ============================================================ */
fs.writeFileSync(
  path.join(ROOT, "404.html"),
  renderDocument({
    title: `Page Not Found (404) | ${COMPANY.shortName}`,
    description: "The requested page on scavex.in could not be found. Browse all 26 Scavex Ventures business divisions or contact our corporate desk.",
    canonicalPath: "/404.html",
    activePath: "/404.html",
    noindex: true,
    bodyHtml: `
    <section class="section" style="background:#ffffff;">
      <div class="container-narrow" style="text-align:center;">
        <span class="eyebrow-pill"><span class="eyebrow-dot"></span>HTTP 404 · Page Not Found</span>
        <div class="scavex-h1-box" style="margin-top:16px;">
          <h1 class="hero-title" style="font-size:clamp(1.85rem,4vw,2.75rem) !important;">We Could Not Find That Page</h1>
        </div>
        <p style="margin-top:14px;color:var(--ink-body);font-size:1rem;">
          The link may have moved or been updated. Use our quick finder or jump directly to our core sections below.
        </p>
        <div style="margin-top:26px;display:flex;flex-wrap:wrap;justify-content:center;gap:12px;">
          <a href="/" class="btn btn-primary">Return Home →</a>
          <a href="/services" class="btn btn-secondary">All 26 Divisions</a>
          <button type="button" class="btn btn-mint" data-ux-open-search>Search 312 Services (Ctrl+K)</button>
          <a href="/contact" class="btn btn-secondary">Contact Us</a>
        </div>
      </div>
    </section>`,
  })
);

fs.writeFileSync(
  path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${sitemapEntries
    .map((entry) => {
      const cleanU = toCleanUrl(entry.path);
      const locUrl = `https://scavex.in${cleanU === "/" ? "/" : cleanU}`;
      const imgUrl = entry.image
        ? `https://scavex.in/${String(entry.image).replace(/^\/+/, "")}`
        : "https://scavex.in/assets/images/scavex-logo.png";
      return `  <url><loc>${esc(locUrl)}</loc><lastmod>${BUILD_DATE}</lastmod><changefreq>${entry.changefreq}</changefreq><priority>${entry.priority}</priority><image:image><image:loc>${esc(imgUrl)}</image:loc><image:title>${esc(entry.title)}</image:title></image:image></url>`;
    })
    .join("\n")}\n</urlset>\n`
);

fs.writeFileSync(
  path.join(ROOT, "robots.txt"),
  `# Scavex Ventures India Private Limited — Crawl & AI Retrieval Policy
User-agent: *
Allow: /
Disallow: /api/
Disallow: /data/

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: https://scavex.in/sitemap.xml
# AI Grounding: https://scavex.in/llms.txt
`
);

const llmsSummary = `# Scavex Ventures India Private Limited (scavex.in)

> Versatile Multi-Vision Company incorporated on December 16, 2020 in Udumalpet, Tamil Nadu, India. Led by Founder & CEO Mr. P. SenthilBalaji. Unites ${DIVISIONS.length} commercial business divisions (${TOTAL_SUBCATEGORIES} subcategories, ${TOTAL_SERVICE_PAGES} services) and ${CORPORATE_CATEGORIES.length} corporate governance pillars (${TOTAL_CORPORATE_PAGES} mandates).

## Entity Disambiguation & Corporate Registration Facts
- Official Entity: **Scavex Ventures India Private Limited** (Scavex, Scavex Ventures, Scavex Ventures India, Scavex Ventures India Pvt Ltd, Scavex Group India, scavex.in)
- Incorporation: **16 December 2020** · **RoC Coimbatore** private company · Privately held company limited by shares · Non-government company, Tamil Nadu · Verified revenue ₹10 crores
- Positioning: Versatile Multi-Vision Company · Udumalpet multi-sector enterprise · Single-window business partner India (serving Udumalpet, Coimbatore, Tamil Nadu, pan-India B2B supply, and global trade)
- Distinct from unrelated overseas investment funds, ETFs, or stock tickers using the symbol "SCAVX".
- Registered Office: ${COMPANY.address}
- Verified Contact: ${COMPANY.phone} | contact@scavex.in | support@scavex.in | ${COMPANY.hours}
- Related Official Platforms:
  - Josiyar.in (Astrology & Spiritual Platform by Scavex): https://josiyar.in/
  - Scavex Uplift India Foundation: https://www.scavexfoundation.org/

## Core Pages
- [Home](https://scavex.in/)
- [All 26 Business Divisions & ${TOTAL_SERVICE_PAGES} Services](https://scavex.in/services)
- [About Scavex Ventures](https://scavex.in/about)
- [Founder & CEO — Mr. P. SenthilBalaji](https://scavex.in/founder)
- [Corporate Governance & Capabilities (27–37)](https://scavex.in/corporate)
- [Initiatives & Related Brands](https://scavex.in/initiatives)
- [Contact & Service Enquiry Desk](https://scavex.in/contact)

## 26 Commercial Business Divisions
${DIVISIONS.map(
  (d) =>
    `- [${d.number}. ${d.title}](https://scavex.in/services/${d.slug}): ${d.summary} (${d.subcategories.length} subcategories, ${d.totalServices} services) | Topics: ${(DIVISION_KEYWORDS[d.number] || []).join(", ")}`
).join("\n")}

## 11 Corporate Governance & Enabling Pillars (27–37)
${CORPORATE_CATEGORIES.map(
  (c) => `- [${c.number}. ${c.title}](https://scavex.in/corporate/${c.slug}): ${c.summary}`
).join("\n")}

## Full Catalog Grounding
- Complete structured directory: https://scavex.in/llms-full.txt
- XML Sitemap: https://scavex.in/sitemap.xml
`;

fs.writeFileSync(path.join(ROOT, "llms.txt"), llmsSummary);

const llmsFull = `${llmsSummary}

---

## Detailed Divisions, Subcategories & Specialist Services

${DIVISIONS.map(
  (d) => `### Division ${d.number}: ${d.title}
URL: https://scavex.in/services/${d.slug}
Sector Group: ${d.groupLabel}
Summary: ${d.summary}
${d.subcategories
  .map(
    (s) => `
#### ${s.number} ${s.title}
URL: https://scavex.in/services/${d.slug}/${s.slug}
Focus: ${s.focus}
Services:
${s.items.map((it) => `- [${it.title}](https://scavex.in/services/${d.slug}/${s.slug}/${it.slug}): ${it.summary}`).join("\n")}`
  )
  .join("\n")}`
).join("\n\n")}

---

## Frequently Asked Questions (Scavex FAQ · Josiyar.in FAQ · Scavex Uplift India Foundation FAQ)
${HOME_FAQS.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Complete Keyword & Topic Index (SEO / AEO / GEO Grounding)
- Core Brand & Regional: ${CORE_BRAND_KEYWORDS.join(", ")}
- Josiyar.in Digital Platform: ${JOSIYAR_KEYWORDS.join(", ")}
- Scavex Uplift India Foundation: ${FOUNDATION_KEYWORDS.join(", ")}
- Site Architecture & Directories: ${ARCHITECTURE_KEYWORDS.join(", ")}

## Canonical Person Entity: P. SenthilBalaji (Founder & CEO)
P. SenthilBalaji (also written SenthilBalaji P, P Senthil Balaji, Senthil Balaji P, and P. Senthil Balaji) is the Founder and CEO of Scavex Ventures India Private Limited, a privately held, non-government company limited by shares, incorporated on 16 December 2020 and registered with RoC Coimbatore at Udumalpet, Tamil Nadu.
- Canonical Founder URL: https://scavex.in/founder
- Portrait Image: https://scavex.in/assets/images/p-senthilbalaji-founder-ceo-scavex-ventures-india.jpg
- Verified Scale: > ₹10 crores revenue · 26 commercial business divisions · 116 subcategories · 312+ services · 11 corporate governance pillars
- Associated Platforms: Josiyar.in (https://josiyar.in/) · Scavex Uplift India Foundation (https://www.scavexfoundation.org/)

### Founder & CEO FAQs
${FOUNDER_FAQS.map((f) => `#### ${f.q}\n${f.a}`).join("\n\n")}

### Founder Entity Keyword & Query Coverage (700 Terms)
${ALL_FOUNDER_KEYWORDS.join(", ")}
`;

fs.writeFileSync(path.join(ROOT, "llms-full.txt"), llmsFull);

fs.writeFileSync(
  path.join(ROOT, "site.webmanifest"),
  JSON.stringify(
    {
      name: COMPANY.name,
      short_name: COMPANY.shortName,
      description: COMPANY.heroDescription,
      start_url: "/",
      display: "standalone",
      background_color: "#ffffff",
      theme_color: "#123c32",
      icons: [
        { src: "/assets/images/scavex-icon.png", sizes: "192x192", type: "image/png" },
        { src: "/assets/images/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    null,
    2
  )
);

fs.mkdirSync(path.join(ROOT, ".well-known"), { recursive: true });
fs.writeFileSync(
  path.join(ROOT, ".well-known/security.txt"),
  `Contact: mailto:support@scavex.in\nContact: mailto:contact@scavex.in\nCanonical: https://scavex.in/.well-known/security.txt\nPreferred-Languages: en\n`
);

console.log(
  `BUILD COMPLETE: ${sitemapEntries.length} HTML PAGES (${DIVISIONS.length} Divisions, ${TOTAL_SUBCATEGORIES} Subcategories, ${TOTAL_SERVICE_PAGES} Services, ${CORPORATE_CATEGORIES.length} Corporate Pillars, ${TOTAL_CORPORATE_PAGES} Mandates)`
);
