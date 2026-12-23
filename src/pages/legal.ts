import { COMPANY, DIVISIONS } from "../data/index.js";
import { esc, renderArchHead, renderDocument } from "../layout/document.js";

export function renderPrivacyPolicyPage(): string {
  return renderDocument({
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
  });
}

export function renderTermsPage(): string {
  return renderDocument({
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
  });
}

export function renderDisclaimerPage(): string {
  return renderDocument({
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
  });
}

export function renderNotFoundPage(): string {
  return renderDocument({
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
  });
}
