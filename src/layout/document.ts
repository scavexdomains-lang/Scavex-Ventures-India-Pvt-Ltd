import {
  ALL_FOUNDER_KEYWORDS,
  ALL_SEO_KEYWORDS,
  ARCHITECTURE_KEYWORDS,
  COMPANY,
  CORE_BRAND_KEYWORDS,
  CORPORATE_CATEGORIES,
  DIVISION_GROUPS,
  DIVISIONS,
  FOUNDER_NAME_VARIANTS,
  TOTAL_SERVICE_PAGES,
  TOTAL_SUBCATEGORIES,
} from "../data/index.js";
import type { DocumentRenderOptions, FaqItem } from "../types.js";

export const BUILD_DATE = new Date().toISOString().slice(0, 10);

export function esc(str: unknown): string {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function toCleanUrl(rawPath: string): string {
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

const ICONS: Record<string, string> = {
  briefcase: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  sparkles: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>`,
};

const ARROW_UP_RIGHT = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`;

export function renderArchHead({ title, actionHref = "", icon = "briefcase" }: { title: string; actionHref?: string; icon?: string }): string {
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

export function renderBracketHead({ title, href = "", icon = "sparkles" }: { title: string; href?: string; icon?: string }): string {
  return renderArchHead({ title, actionHref: href, icon });
}

export function renderCenterHead({ title, icon = "sparkles" }: { title: string; icon?: string }): string {
  return renderArchHead({ title, actionHref: "", icon });
}

export const HOME_FAQS: FaqItem[] = [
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

export const FOUNDER_FAQS: FaqItem[] = [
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

export const localBusinessJsonLd: Record<string, unknown> = {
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
  areaServed: ["Udumalpet", "Tiruppur", "Coimbatore", "Tamil Nadu", "India", "Worldwide"],
  parentOrganization: { "@id": "https://scavex.in/#organization" },
};

export const homeFaqJsonLd: Record<string, unknown> = {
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

export const homeOfferCatalogJsonLd: Record<string, unknown> = {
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

function renderHeader(activePath: string): string {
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
            ${DIVISION_GROUPS.map(
              (g) => `<button type="button" class="mega-filter-chip" data-mega-filter="${esc(g.id)}" aria-pressed="false">${esc(g.label)}</button>`
            ).join("")}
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

function renderFooter(): string {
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
            <li style="margin-top:10px;"><a href="https://www.scavexfoundation.org/" target="_blank" rel="noopener noreferrer">Scavex Uplift India Foundation ↗</a></li>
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

function getParentContext(cleanCanon: string): { href: string; label: string; enquireHref: string } | null {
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

function renderPageNavStrip(cleanCanon: string): string {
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

export function renderDocument({
  title,
  description,
  canonicalPath,
  activePath,
  bodyHtml,
  includeIntro = false,
  jsonLd = null,
  keywords = "",
  ogImage = "/assets/images/scavex-logo.png",
  noindex = false,
}: DocumentRenderOptions): string {
  const cleanCanon = toCleanUrl(canonicalPath).split(/[?#]/)[0];
  const fullCanonicalUrl = `https://scavex.in${cleanCanon === "/" ? "/" : cleanCanon}`;
  const fullOgImage = ogImage.startsWith("http") ? ogImage : `https://scavex.in/${ogImage.replace(/^\/+/, "")}`;

  const rewriteBodyPaths = (htmlStr: string): string =>
    String(htmlStr || "")
      .replace(/<img(?![^>]*decoding=)/g, '<img decoding="async"')
      .replace(/\b(href|data-base-href)="\/index\.html([?#][^"]*)?"/g, (_, attr: string, tail?: string) => `${attr}="/${tail || ""}"`)
      .replace(/\b(href|data-base-href)="(\/[^"#?]+)\/index\.html([?#][^"]*)?"/g, (_, attr: string, base: string, tail?: string) => `${attr}="${base}${tail || ""}"`)
      .replace(/\b(href|data-base-href)="(\/[^"#?]+)\.html([?#][^"]*)?"/g, (_, attr: string, base: string, tail?: string) => `${attr}="${base}${tail || ""}"`);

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
    ? jsonLd.filter((n): n is Record<string, unknown> => Boolean(n)).map((n) => ({ ...n, "@context": undefined }))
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
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/images/scavex-icon.png?v=5">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/images/favicon-32x32.png?v=5">
  <link rel="icon" type="image/png" sizes="16x16" href="/assets/images/favicon-16x16.png?v=5">
  <link rel="icon" href="/favicon.ico?v=5" sizes="any">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/images/apple-touch-icon.png?v=5">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&family=Manrope:wght@500;600;700;800&family=Newsreader:ital,opsz,wght@0,6..72,500;0,6..72,600;1,6..72,500;1,6..72,600&family=Outfit:wght@600;700;800&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/css/styles.css?v=20261228i">
  <script type="application/ld+json">${JSON.stringify(pageSchemaGraph)}</script>
</head>
<body>
  ${renderedShell}
  <script type="module" src="/assets/js/main.js?v=20261228g"></script>
</body>
</html>`;
}

export function renderHomeMainServicesSection(): string {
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
      ${DIVISION_GROUPS.map(
        (g) => `<button type="button" class="cat-filter-chip" data-cat-group-filter="${esc(g.id)}" aria-pressed="false">${esc(g.label)}</button>`
      ).join("")}
    </div>
    <div class="cat-filter-meta">
      <label for="cat-quick-search" class="visually-hidden">Search 26 divisions, subcategories, or services</label>
      <input id="cat-quick-search" type="search" class="cat-quick-search" placeholder="Search divisions or 312 services...">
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
