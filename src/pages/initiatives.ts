import { COMPANY, CORE_BRAND_KEYWORDS, FOUNDATION_KEYWORDS, JOSIYAR_KEYWORDS } from "../data/index.js";
import { renderArchHead, renderDocument } from "../layout/document.js";

export function renderInitiativesPage(): string {
  return renderDocument({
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
  });
}
