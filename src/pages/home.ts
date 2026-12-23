import {
  ARCHITECTURE_KEYWORDS,
  COMPANY,
  CORE_BRAND_KEYWORDS,
  CORPORATE_CATEGORIES,
  DIVISIONS,
  TOTAL_SERVICE_PAGES,
} from "../data/index.js";
import {
  esc,
  homeFaqJsonLd,
  homeOfferCatalogJsonLd,
  localBusinessJsonLd,
  renderArchHead,
  renderBracketHead,
  renderCenterHead,
  renderDocument,
  renderHomeMainServicesSection,
} from "../layout/document.js";

export function renderHomePage(): string {
  const homeBody = `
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
              Operating as a true <strong>Versatile Multi-Vision Company</strong>, ${esc(COMPANY.name)} provides <strong>All Kind of comprehensive solutions across every major sector</strong>—spanning Vedic Astrology, Cinema, Maritime Engineering, Politics &amp; Public Affairs, Corporate Advisory, Agriculture, Industrial Manufacturing, Infrastructure, Healthcare, Textiles, Environmental Recovery, and Artificial Intelligence across ${DIVISIONS.length} business divisions. Guided by Founder &amp; CEO <strong>P. SenthilBalaji</strong> (Mechanical Engineering, Naval Architecture &amp; Owner's Representative on <em>Sindhu Sadhana</em>, IMO 9608855), we connect specialised expertise to boost per capita income and advance national economic development.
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

  <section id="what-we-offer" class="section section-surface">
    <div class="container">
      ${renderArchHead({
        title: "What We Offer — 26 Business Divisions",
        actionHref: "/contact.html",
      })}

      ${renderHomeMainServicesSection()}
    </div>
  </section>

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
            desc: "Every one of our 26 divisions branches cleanly into dedicated subcategories and specialist pages explained in plain English.",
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

  return renderDocument({
    title: `${COMPANY.name} | Versatile Multi-Vision Company | 26 Business Divisions`,
    description: COMPANY.heroDescription,
    keywords: [...CORE_BRAND_KEYWORDS, ...ARCHITECTURE_KEYWORDS].join(", "),
    canonicalPath: "/index.html",
    activePath: "/index.html",
    ogImage: "/assets/images/scavex-emblem.jpg",
    jsonLd: [localBusinessJsonLd, homeOfferCatalogJsonLd, homeFaqJsonLd],
    bodyHtml: homeBody,
    includeIntro: true,
  });
}
