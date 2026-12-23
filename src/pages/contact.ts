import { COMPANY, CORE_BRAND_KEYWORDS, CORPORATE_CATEGORIES, DIVISIONS } from "../data/index.js";
import { esc, localBusinessJsonLd, renderArchHead, renderDocument } from "../layout/document.js";

export function renderContactPage(): string {
  return renderDocument({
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
  });
}
