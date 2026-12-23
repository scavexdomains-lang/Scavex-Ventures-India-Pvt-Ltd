import { ARCHITECTURE_KEYWORDS, COMPANY, CORE_BRAND_KEYWORDS } from "../data/index.js";
import { esc, HOME_FAQS, homeFaqJsonLd, renderArchHead, renderDocument } from "../layout/document.js";

export function renderAboutPage(): string {
  return renderDocument({
    title: `About Us & Leadership | Versatile Multi-Vision Company | ${COMPANY.shortName}`,
    description: `Learn about ${COMPANY.name}—a Versatile Multi-Vision Company founded by P. SenthilBalaji spanning 26 commercial divisions from Astrology to Artificial Intelligence.`,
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
  });
}
