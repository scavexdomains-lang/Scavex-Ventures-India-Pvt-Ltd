import { renderDivisionVisualStudio, renderRichVisualGallery } from "./visual-widgets.mjs";

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* Interactive Division Capability Explorer (Live JS-Powered Switcher for All 12 Divisions) */
function renderInteractiveDivisionPanel(cat, theme) {
  const items = theme.domainItems || [];
  if (items.length === 0) return "";

  return `
  <div class="div-interactive-panel reveal" data-interactive-tabs>
    <div class="div-int-head">
      <div>
        <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Interactive ${esc(cat.shortTitle)} Explorer</span>
        <h3 style="margin-top:6px;font-family:var(--font-display);font-size:clamp(1.18rem,2vw,1.45rem);font-weight:800;color:var(--ink-primary);">
          ${esc(theme.domainSectionsTitle || `Explore ${cat.shortTitle} Areas`)}
        </h3>
      </div>
      <span style="font-size:0.78rem;font-weight:700;color:var(--div-badge);">${items.length} Focus Areas</span>
    </div>

    <div class="div-int-tabs" role="tablist" aria-label="${esc(cat.shortTitle)} areas">
      ${items
      .map(
        (it, idx) => `
        <button type="button" class="div-int-tab" role="tab" aria-selected="${idx === 0 ? "true" : "false"}" data-tab-idx="${idx}">
          <span>${String(idx + 1).padStart(2, "0")}</span>
          <span>${esc(it.title)}</span>
        </button>`
      )
      .join("")}
    </div>

    <div class="div-int-panels" aria-live="polite">
      ${items
      .map(
        (it, idx) => `
        <div class="div-int-body" role="tabpanel" data-panel-idx="${idx}" ${idx === 0 ? "" : "hidden"}>
          <div class="div-int-content">
            <span style="font-size:0.72rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:var(--div-badge);">Focus Area ${String(idx + 1).padStart(2, "0")}</span>
            <h4 style="margin-top:6px;font-family:var(--font-display);font-size:1.25rem;font-weight:800;color:var(--ink-primary);">${esc(it.title)}</h4>
            <p style="margin-top:8px;font-size:0.95rem;color:var(--ink-body);line-height:1.68;">${esc(it.detail)}</p>
          </div>
          <div class="div-int-side">
            <p style="font-size:0.74rem;font-weight:700;color:var(--ink-muted);text-transform:uppercase;">Division Coverage</p>
            <p style="margin-top:4px;font-size:0.86rem;font-weight:600;color:var(--ink-primary);">${esc(theme.promoHeadline)}</p>
            <a href="/contact.html?category=${encodeURIComponent(cat.slug)}&subject=${encodeURIComponent(it.title)}" class="btn btn-primary btn-sm" style="margin-top:12px;">
              Enquire About This Area →
            </a>
          </div>
        </div>`
      )
      .join("")}
    </div>
  </div>`;
}

function renderDomainWorkflowBand(cat) {
  const flows = {
    "maritime-engineering": {
      label: "Naval Engineering & Classification Coordination",
      note: "Technical consultancy and coordination — statutory class approvals remain solely with IRS, DNV, and maritime authorities.",
      steps: [
        { k: "01", t: "Ship Design & Feasibility", d: "Hull form concepts, general arrangement review, and marine research specifications." },
        { k: "02", t: "Owner Representative", d: "On-site shipyard supervision, quality milestone verification, and sea-trial support." },
        { k: "03", t: "IRS & DNV Liaison", d: "Compilation of engineering documentation and coordination of classification inspections." },
        { k: "04", t: "OEM & Make in India", d: "Bridging foreign marine equipment OEMs with domestic yards and statutory clearances." },
      ],
    },
    "technology-finance": {
      label: "Digital Architecture & Regulatory Boundaries",
      note: "Technology development and general financial consulting are cleanly separated from regulated custody or banking.",
      steps: [
        { k: "01", t: "Experience & AI Layer", d: "Modern web portals, e-commerce engineering, and business workflow AI integration." },
        { k: "02", t: "Platform Engineering", d: "Scalable analytics dashboards, automation pipelines, and digital transformation." },
        { k: "03", t: "Blockchain & Wallets", d: "Distributed ledger systems, wallets, token creation, and exchange technology subject to permits." },
        { k: "04", t: "Commercial Advisory", d: "Business financial consulting and facilitation strictly separate from SEBI/RBI practice." },
      ],
    },
    "environmental-management": {
      label: "Industrial Circular Recovery Pipeline",
      note: "Coordinated across industrial, metallic, electronic, chemical, and satellite-related waste under authorised Pollution Control Board channels.",
      steps: [
        { k: "01", t: "Plant Collection", d: "Scheduled industrial, metallic, electronic, chemical, and specialised waste handling." },
        { k: "02", t: "Segregation & Tracking", d: "Categorised sorting distinguishing recoverable alloys and electronics from regulated residues." },
        { k: "03", t: "Resource Recovery", d: "Authorised recycling pathways returning recovered metals and fractions into industry." },
        { k: "04", t: "Responsible Disposal", d: "Transparent final handling through compliant processing partners without unverified claims." },
      ],
    },
    "agriculture-animal-husbandry": {
      label: "Integrated Soil-to-Livestock Cycle",
      note: "Supporting farms, organic growers, and dairy cooperatives with agricultural productivity and compound nutrition.",
      steps: [
        { k: "01", t: "Soil & Saturation", d: "Improving moisture retention and organic topsoil structure via soil catalysts." },
        { k: "02", t: "Fertilisers & Inputs", d: "Nutritional blends and balanced crop inputs supporting seasonal farm yield." },
        { k: "03", t: "Farm Mechanisation", d: "Equipping estates and farms with organic farming tools and agricultural machinery." },
        { k: "04", t: "Dairy Nutrition", d: "Supplying consistent compound cattle feed and supporting livestock feed manufacturing." },
      ],
    },
  };

  const flow = flows[cat.slug] || {
    label: `${cat.shortTitle} Approach & Process`,
    note: "Plain-English scoping, specialist coordination, and regulatory distinction across all division activities.",
    steps: [
      { k: "01", t: "Scope & Discovery", d: "Understand commercial objectives, industry context, and statutory compliance boundaries." },
      { k: "02", t: "Execution Plan", d: `Structure clear workstreams across ${cat.subcategories.length} dedicated category areas.` },
      { k: "03", t: "Coordinated Delivery", d: "Align domain specialists, technical reviewers, suppliers, or operational teams." },
      { k: "04", t: "Ecosystem Synergy", d: "Connect relevant complementary Scavex divisions for cohesive enterprise support." },
    ],
  };

  return `
  <div class="diagram-stage-box reveal">
    <div class="diagram-head">
      <span class="eyebrow-pill"><span class="eyebrow-dot"></span>${esc(flow.label)}</span>
      <span style="font-size:0.78rem;font-weight:700;color:var(--ink-muted);">${esc(cat.shortTitle)}</span>
    </div>
    <div class="diagram-steps-strip">
      ${flow.steps
      .map(
        (s) => `
        <div class="diagram-step-pill">
          <strong style="color:var(--div-badge);">${s.k} · ${esc(s.t)}</strong>
          <span>${esc(s.d)}</span>
        </div>`
      )
      .join("")}
    </div>
    <p style="margin-top:14px;font-size:0.78rem;color:var(--ink-muted);">${esc(flow.note)}</p>
  </div>`;
}

function renderStorytellingNarrative(cat, theme) {
  return `
  <section class="section ${theme.artDirection.patternClass}" style="background:#ffffff;">
    <div class="container">
      <div class="editorial-split">
        <article class="editorial-col-lead reveal">
          <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Industry Overview</span>
          <h2 class="editorial-h2">Understanding ${esc(cat.shortTitle)}</h2>
          <p class="editorial-p">${esc(theme.whatIndustryInvolves)}</p>
        </article>
        <article class="editorial-col-body reveal">
          <span class="eyebrow-pill" style="color:var(--ink-primary);">What Scavex Covers</span>
          <h3 class="editorial-h3">${esc(theme.promoHeadline)}</h3>
          <p class="editorial-p">${esc(theme.divisionStory)}</p>
        </article>
      </div>
    </div>
  </section>`;
}

function renderGalleryBand(cat, relatedCats = [], layoutKey = "mosaic") {
  const variantMap = {
    "cinema-storyboard": "filmstrip",
    "industrial-catalog": "grid4",
    "maritime-blueprint": "spread",
    "astrology-sanctuary": "spread",
    "infrastructure-architecture": "grid4",
  };
  const variant = variantMap[layoutKey] || "mosaic";
  const subPhotos = cat.subcategories.map((s) => ({
    src: s.image,
    alt: s.imageAlt,
    title: s.title,
    tag: cat.shortTitle,
    href: `/businesses/${s.slug}.html`,
  }));
  const fallbackPhotos = relatedCats.map((rc) => ({
    src: rc.image,
    alt: rc.imageAlt,
    title: rc.title,
    tag: `Allied · ${rc.shortTitle}`,
    href: `/businesses/${rc.slug}.html`,
  }));

  const combined = [
    {
      src: cat.image,
      alt: cat.imageAlt,
      title: `${cat.shortTitle} Overview`,
      tag: `Division ${cat.number}`,
      href: `/businesses/${cat.slug}.html`,
    },
    ...subPhotos,
    ...fallbackPhotos,
  ].slice(0, 4);

  return renderRichVisualGallery({
    heading: `${cat.shortTitle} Across Real Environments`,
    subtitle: `Explore related service tracks and complementary capabilities connected to ${cat.title}.`,
    items: combined,
    variant,
  });
}

export function composeCategoryPage({ cat, theme, relatedCats, totalCaps, helpers }) {
  const { renderArchHead, renderBracketHead, renderCenterHead, renderCategoryHero, renderSpecialSpotlight } = helpers;
  const layoutKey = theme.artDirection.layoutKey;
  const motionCls = theme.artDirection.motionClass || "";

  const alternatingSubSection = `
    <section class="section section-surface">
      <div class="container">
        ${renderArchHead({ title: `${cat.shortTitle} Business Categories`, icon: cat.icon })}
        <div class="alt-bands-stack">
          ${cat.subcategories
      .map(
        (sub, sIdx) => `
            <article class="alt-feature-row ${sIdx % 2 === 1 ? "is-reversed" : ""} reveal">
              <div class="alt-feature-media">
                <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" loading="lazy">
              </div>
              <div class="alt-feature-copy">
                <span class="eyebrow-pill">Category ${sIdx + 1} of ${cat.subcategories.length}</span>
                <h3 style="margin-top:8px;font-family:var(--font-display);font-size:1.35rem;font-weight:800;color:var(--ink-primary);">
                  <a href="/businesses/${esc(sub.slug)}.html">${esc(sub.title)}</a>
                </h3>
                <p style="margin-top:8px;font-size:0.94rem;color:var(--ink-body);line-height:1.65;">${esc(sub.whatItMeans)}</p>
                <p style="margin-top:8px;font-size:0.88rem;color:var(--ink-secondary);line-height:1.6;"><strong>Scavex Scope:</strong> ${esc(sub.whatScavexOffers)}</p>
                <div class="rich-sub-caps">
                  ${sub.capabilities.map((cp) => `<span class="rich-sub-cap-pill">${esc(cp)}</span>`).join("")}
                </div>
                <div style="margin-top:16px;">
                  <a href="/businesses/${esc(sub.slug)}.html" class="btn btn-primary btn-sm">Explore ${esc(sub.title)} →</a>
                </div>
              </div>
            </article>`
      )
      .join("")}
        </div>
      </div>
    </section>`;

  const cardSubSection = `
    <section class="section section-surface">
      <div class="container">
        ${renderArchHead({ title: `${cat.shortTitle} Business Categories`, icon: cat.icon })}
        <div class="categories-grid">
          ${cat.subcategories
      .map(
        (sub) => `
            <article class="rich-sub-card reveal">
              <div class="rich-sub-media">
                <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" loading="lazy">
              </div>
              <div class="rich-sub-body">
                <h3 class="card-title" style="font-size:1.12rem;"><a href="/businesses/${esc(sub.slug)}.html">${esc(sub.title)}</a></h3>
                <p class="card-desc" style="margin-top:8px;">${esc(sub.whatItMeans)}</p>
                <div class="rich-sub-caps" aria-label="Included capabilities">
                  ${sub.capabilities.slice(0, 4).map((cp) => `<span class="rich-sub-cap-pill">${esc(cp)}</span>`).join("")}
                </div>
                <div class="service-card-footer" style="margin-top:auto;padding-top:14px;">
                  <span class="card-meta">${sub.capabilities.length} Capabilities</span>
                  <a href="/businesses/${esc(sub.slug)}.html" class="card-link-cta">Open Category →</a>
                </div>
              </div>
            </article>`
      )
      .join("")}
        </div>
      </div>
    </section>`;

  const domainInteractiveSection = `
    <section class="section ${theme.artDirection.patternClass}" style="background:#ffffff;">
      <div class="container">
        ${renderBracketHead({
    title: theme.domainSectionsTitle || `Capabilities in ${cat.shortTitle}`,
    href: `/contact.html?category=${encodeURIComponent(cat.slug)}`,
    icon: cat.icon,
  })}

        ${renderInteractiveDivisionPanel(cat, theme)}

        <div style="margin-top:26px;">
          ${layoutKey === "cinema-storyboard" || layoutKey === "sports-vitality"
      ? `<div class="storyboard-track reveal">
                  ${theme.domainItems
        .map(
          (it, dIdx) => `
                    <article class="storyboard-frame">
                      <span class="storyboard-num">0${dIdx + 1}</span>
                      <h3>${esc(it.title)}</h3>
                      <p>${esc(it.detail)}</p>
                    </article>`
        )
        .join("")}
                </div>`
      : layoutKey === "astrology-sanctuary" || layoutKey === "political-dossier" || layoutKey === "consulting-editorial"
        ? `<div class="editorial-ledger reveal">
                    ${theme.domainItems
          .map(
            (it, dIdx) => `
                      <div class="ledger-row">
                        <div class="ledger-title"><span class="ledger-num">${String(dIdx + 1).padStart(2, "0")}</span><strong>${esc(it.title)}</strong></div>
                        <p class="ledger-desc">${esc(it.detail)}</p>
                      </div>`
          )
          .join("")}
                  </div>`
        : `<div class="blueprint-grid reveal">
                    ${theme.domainItems
          .map(
            (it, dIdx) => `
                      <article class="blueprint-cell">
                        <span class="promo-pillar-tag">Focus ${String(dIdx + 1).padStart(2, "0")}</span>
                        <h3>${esc(it.title)}</h3>
                        <p>${esc(it.detail)}</p>
                      </article>`
          )
          .join("")}
                  </div>`
    }
        </div>

        ${renderSpecialSpotlight(theme)}
      </div>
    </section>`;

  const gfxFamily =
    layoutKey === "maritime-blueprint" || layoutKey === "infrastructure-architecture" || layoutKey === "technology-architecture"
      ? "spec"
      : layoutKey === "cinema-storyboard" || layoutKey === "sports-vitality"
        ? "reel"
        : layoutKey === "astrology-sanctuary" || layoutKey === "social-foundation"
          ? "medallion"
          : "conduit";

  const whyPartnerSection = `
    <section class="section section-slate">
      <div class="container">
        ${renderArchHead({
    title: `Approach & Capabilities`,
    actionHref: `/contact.html?category=${encodeURIComponent(cat.slug)}`,
    icon: cat.icon,
  })}

        ${renderDomainWorkflowBand(cat)}

        <div class="div-gfx-pillars div-gfx-${gfxFamily}" style="margin-top:26px;">
          ${theme.valuePillars
      .map(
        (vp, vIdx) => {
          const pct = [92, 86, 80, 76][vIdx % 4];
          return `
            <article class="div-gfx-card is-${gfxFamily} reveal">
              <div class="div-gfx-card-top">
                <span class="promo-pillar-tag">${esc(vp.tag)}</span>
                <span class="div-gfx-num">0${vIdx + 1}</span>
              </div>
              <h3>${esc(vp.title)}</h3>
              <p>${esc(vp.desc)}</p>
              ${gfxFamily === "spec"
              ? `<div class="div-gfx-meter"><span style="width:${pct}%"></span></div>`
              : gfxFamily === "reel"
                ? `<div class="div-gfx-reel-bar"><span>FRAME 0${vIdx + 1}</span><span>● ACTIVE TRACK</span></div>`
                : gfxFamily === "medallion"
                  ? `<div class="div-gfx-ornament" aria-hidden="true"><span></span></div>`
                  : `<div class="div-gfx-step-line"><span>Stage 0${vIdx + 1}</span><span>→</span></div>`}
            </article>`;
        }
      )
      .join("")}
        </div>
      </div>
    </section>`;

  const whoAndSynergySection = `
    <section class="section" style="background:#ffffff;">
      <div class="container">
        ${renderBracketHead({ title: `Applications & Ecosystem Links`, href: "/industries.html", icon: cat.icon })}

        <div class="div-who-matrix is-${gfxFamily}">
          ${theme.whoItServes
      .map(
        (ws, wIdx) => `
            <article class="div-who-node reveal">
              <div class="div-who-node-head">
                <span class="div-who-badge">0${wIdx + 1}</span>
                <span class="eyebrow-pill">Stakeholder Fit</span>
              </div>
              <h3>${esc(ws.role)}</h3>
              <p>${esc(ws.need)}</p>
            </article>`
      )
      .join("")}
        </div>

        <div style="margin-top:34px;">
          <p style="font-size:0.74rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:var(--div-badge);margin-bottom:12px;">
            Connected Scavex Divisions
          </p>
          <div class="synergy-grid">
            ${theme.synergies
      .map(
        (syn) => `
              <a href="/businesses/${esc(syn.slug)}.html" class="synergy-card reveal">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                  <strong style="font-family:var(--font-display);font-size:0.95rem;color:var(--ink-primary);">${esc(syn.title)}</strong>
                  <span style="color:var(--div-badge);font-weight:800;">→</span>
                </div>
                <p style="margin-top:6px;font-size:0.83rem;color:var(--ink-body);line-height:1.55;">${esc(syn.note)}</p>
              </a>`
      )
      .join("")}
          </div>
        </div>
      </div>
    </section>`;

  const faqAndClosingSection = `
    <section class="section section-slate">
      <div class="container">
        ${renderCenterHead({ title: `Frequently Asked Questions`, icon: cat.icon })}
        <div class="faq-stack reveal">
          ${theme.faqs
      .map(
        (fq, fIdx) => `
            <details class="faq-item" ${fIdx === 0 ? "open" : ""}>
              <summary class="faq-question">
                <span>${esc(fq.q)}</span>
                <span class="faq-icon" aria-hidden="true">+</span>
              </summary>
              <div class="faq-answer">${esc(fq.a)}</div>
            </details>`
      )
      .join("")}
        </div>

        <div class="about-showcase-card reveal" style="margin-top:42px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px;">
          <div style="max-width:640px;">
            <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Scavex Ventures India Private Limited</span>
            <h2 style="margin-top:10px;font-family:var(--font-display);font-size:clamp(1.35rem,2.4vw,1.75rem);font-weight:800;">
              Discuss ${esc(cat.shortTitle)} With Our Team
            </h2>
            <p style="margin-top:8px;color:var(--ink-body);">Share your requirements so our team can connect the appropriate business desk.</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <a href="/contact.html?category=${encodeURIComponent(cat.slug)}" class="btn btn-primary">Send Business Enquiry →</a>
            <a href="tel:+919363065266" class="btn btn-secondary">Call +91 93630 65266</a>
          </div>
        </div>

        <div class="disclaimer-box" style="margin-top:26px;">
          <strong>Regulatory &amp; Scope Notice:</strong> ${esc(cat.disclaimer)}
        </div>
      </div>
    </section>

    <section class="section-tight" style="background:#ffffff;">
      <div class="container">
        ${renderBracketHead({ title: "Explore Other Business Divisions", href: "/industries.html", icon: "briefcase" })}
        <div class="categories-grid" style="margin-top:0;">
          ${relatedCats
      .map(
        (rc) => `
            <a href="/businesses/${esc(rc.slug)}.html" class="info-panel" style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
              <div>
                <p style="font-size:0.7rem;font-weight:800;color:var(--scavex-gold-deep);">DIVISION ${esc(rc.number)}</p>
                <p style="font-weight:700;color:var(--ink-primary);margin-top:2px;">${esc(rc.title)}</p>
              </div>
              <span style="color:var(--scavex-green-accessible);font-weight:700;">→</span>
            </a>`
      )
      .join("")}
        </div>
      </div>
    </section>`;

  const visualStudioBand = `
    <section class="section section-surface">
      <div class="container">
        ${renderDivisionVisualStudio(cat)}
      </div>
    </section>`;

  const gallerySection = renderGalleryBand(cat, relatedCats, layoutKey);

  // Truly distinct section sequences across division archetypes — every division includes bespoke visuals & photos
  let sectionsFlow;
  if (layoutKey === "industrial-catalog" || layoutKey === "agriculture-landscape") {
    sectionsFlow = renderStorytellingNarrative(cat, theme) + visualStudioBand + alternatingSubSection + gallerySection + domainInteractiveSection + whyPartnerSection + whoAndSynergySection + faqAndClosingSection;
  } else if (layoutKey === "cinema-storyboard" || layoutKey === "sports-vitality") {
    sectionsFlow = renderStorytellingNarrative(cat, theme) + gallerySection + visualStudioBand + domainInteractiveSection + cardSubSection + whyPartnerSection + whoAndSynergySection + faqAndClosingSection;
  } else if (layoutKey === "astrology-sanctuary" || layoutKey === "social-foundation") {
    sectionsFlow = renderStorytellingNarrative(cat, theme) + domainInteractiveSection + visualStudioBand + cardSubSection + gallerySection + whoAndSynergySection + whyPartnerSection + faqAndClosingSection;
  } else if (layoutKey === "maritime-blueprint" || layoutKey === "infrastructure-architecture" || layoutKey === "technology-architecture") {
    sectionsFlow = renderStorytellingNarrative(cat, theme) + visualStudioBand + whyPartnerSection + domainInteractiveSection + cardSubSection + gallerySection + whoAndSynergySection + faqAndClosingSection;
  } else {
    sectionsFlow = renderStorytellingNarrative(cat, theme) + cardSubSection + visualStudioBand + gallerySection + domainInteractiveSection + whoAndSynergySection + whyPartnerSection + faqAndClosingSection;
  }

  return `
  <div class="div-themed-scope ${motionCls}" data-div-theme="${esc(cat.slug)}" style="--div-accent:${theme.themeVars.accent};--div-soft:${theme.themeVars.accentSoft};--div-accent-soft:${theme.themeVars.accentSoft};--div-border:${theme.themeVars.accentBorder};--div-accent-border:${theme.themeVars.accentBorder};--div-tint:${theme.themeVars.accentTint};--div-accent-tint:${theme.themeVars.accentTint};--div-badge:${theme.themeVars.badgeText};">
    ${renderCategoryHero(cat, theme, totalCaps)}
    ${sectionsFlow}
  </div>`;
}
