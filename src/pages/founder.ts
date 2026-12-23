import {
  COMPANY,
  FOUNDER_CLUSTER_1_NAMES,
  FOUNDER_CLUSTER_2_SCAVEX,
  FOUNDER_CLUSTER_3_GEOGRAPHY,
  FOUNDER_CLUSTER_4_SCALE,
  FOUNDER_CLUSTER_5_INITIATIVES,
  FOUNDER_CLUSTER_7_KNOWLEDGE,
} from "../data/index.js";
import { esc, FOUNDER_FAQS, renderArchHead, renderDocument } from "../layout/document.js";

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

export function renderFounderPage(): string {
  return renderDocument({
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
  });
}
