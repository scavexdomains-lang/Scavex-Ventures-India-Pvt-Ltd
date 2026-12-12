function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderDomainDiagram(cat) {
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
      note: "General technology engineering and commercial financial consulting are cleanly separated from regulated custody or banking.",
      steps: [
        { k: "01", t: "Experience & AI Layer", d: "Modern web portals, e-commerce engineering, and practical business workflow AI integration." },
        { k: "02", t: "Platform Engineering", d: "Scalable analytics dashboards, automation pipelines, and digital transformation." },
        { k: "03", t: "Blockchain & Wallets", d: "Distributed ledger systems, wallets, token creation, and exchange technology subject to permits." },
        { k: "04", t: "Commercial Advisory", d: "Business financial consulting and facilitation strictly separate from SEBI/RBI practice." },
      ],
    },
    "environmental-management": {
      label: "Industrial Circular Recovery Pipeline",
      note: "Coordinated across industrial, metallic, electronic, chemical, and satellite-related waste under authorised Pollution Control Board channels.",
      steps: [
        { k: "01", t: "Plant Collection", d: "Scheduled industrial, metallic, electronic, chemical, and specialised waste pick-up." },
        { k: "02", t: "Segregation & Manifests", d: "Categorised sorting distinguishing recoverable alloys and electronics from regulated residues." },
        { k: "03", t: "Resource Recovery", d: "Authorised recycling channels returning recovered metals and fractions into industry." },
        { k: "04", t: "Responsible Disposal", d: "Transparent final handling through compliant treatment partners without unverified claims." },
      ],
    },
    "agriculture-animal-husbandry": {
      label: "Integrated Soil-to-Livestock Value Chain",
      note: "Supporting farms, organic growers, and dairy cooperatives around Udumalpet and across agricultural belts.",
      steps: [
        { k: "01", t: "Soil & Saturation", d: "Improving moisture retention and organic topsoil structure via soil catalysts." },
        { k: "02", t: "Fertilisers & Inputs", d: "Nutritional blends and balanced crop inputs supporting dependable seasonal yield." },
        { k: "03", t: "Farm Mechanisation", d: "Equipping estates and farms with organic farming tools and agricultural machinery." },
        { k: "04", t: "Dairy Nutrition", d: "Supplying consistent compound cattle feed and supporting livestock feed manufacturing." },
      ],
    },
  };

  const flow = flows[cat.slug] || {
    label: `${cat.shortTitle} Delivery Methodology`,
    note: "Plain-English scoping, specialist coordination, and regulatory distinction across all client mandates.",
    steps: [
      { k: "01", t: "Scope & Discovery", d: "Understand commercial goals, technical parameters, and statutory compliance boundaries." },
      { k: "02", t: "Execution Blueprint", d: `Structure clear workstreams across ${cat.subcategories.length} aligned service verticals.` },
      { k: "03", t: "Coordinated Delivery", d: "Mobilise domain specialists, engineering reviewers, suppliers, or operations teams." },
      { k: "04", t: "Continuity & Growth", d: "Complete milestones transparently and connect complementary Scavex divisions where helpful." },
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
          <span class="eyebrow-pill"><span class="eyebrow-dot"></span>What Is This Industry?</span>
          <h2 class="editorial-h2">Understanding ${esc(cat.shortTitle)}</h2>
          <p class="editorial-p">${esc(theme.whatIndustryInvolves)}</p>
        </article>
        <article class="editorial-col-body reveal">
          <span class="eyebrow-pill" style="background:var(--div-soft);">What Scavex Offers</span>
          <h3 class="editorial-h3">${esc(theme.promoHeadline)}</h3>
          <p class="editorial-p">${esc(theme.divisionStory)}</p>
        </article>
      </div>
    </div>
  </section>`;
}

function renderGalleryBand(cat, theme) {
  const photos = [
    { src: cat.image, alt: cat.imageAlt, label: cat.shortTitle },
    ...cat.subcategories.slice(0, 3).map((s) => ({ src: s.image, alt: s.imageAlt, label: s.title })),
  ];
  return `
  <section class="section-tight" style="background:#ffffff;">
    <div class="container">
      <div class="industry-gallery-strip reveal" aria-label="${esc(cat.shortTitle)} Visual Gallery">
        ${photos
      .map(
        (p, idx) => `
          <figure class="gallery-fig ${idx === 0 ? "is-wide" : ""}">
            <img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy">
            <figcaption>${esc(p.label)}</figcaption>
          </figure>`
      )
      .join("")}
      </div>
    </div>
  </section>`;
}

export function composeCategoryPage({ cat, theme, relatedCats, totalCaps, helpers }) {
  const { renderArchHead, renderBracketHead, renderCenterHead, renderCategoryHero, renderSpecialSpotlight } = helpers;
  const layoutKey = theme.artDirection.layoutKey;
  const motionCls = theme.artDirection.motionClass || "";

  // Rich alternating subcategory rows for Catalog / Industrial / Agri layouts
  const alternatingSubSection = `
    <section class="section section-surface">
      <div class="container">
        ${renderArchHead({ title: `${cat.shortTitle} Services`, icon: cat.icon })}
        <div class="alt-bands-stack">
          ${cat.subcategories
      .map(
        (sub, sIdx) => `
            <article class="alt-feature-row ${sIdx % 2 === 1 ? "is-reversed" : ""} reveal">
              <div class="alt-feature-media">
                <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" loading="lazy">
                <span class="collage-tag-top">${esc(cat.number)}.${sIdx + 1}</span>
              </div>
              <div class="alt-feature-copy">
                <span class="eyebrow-pill" style="font-size:0.68rem;">Subcategory ${sIdx + 1} of ${cat.subcategories.length}</span>
                <h3 style="margin-top:10px;font-family:var(--font-display);font-size:1.35rem;font-weight:800;color:var(--ink-primary);">
                  <a href="/businesses/${esc(sub.slug)}.html">${esc(sub.title)}</a>
                </h3>
                <p style="margin-top:8px;font-size:0.94rem;color:var(--ink-body);line-height:1.65;">${esc(sub.whatItMeans)}</p>
                <p style="margin-top:8px;font-size:0.88rem;color:var(--ink-secondary);line-height:1.6;"><strong>Scavex Role:</strong> ${esc(sub.whatScavexOffers)}</p>
                <div class="rich-sub-caps">
                  ${sub.capabilities.map((cp) => `<span class="rich-sub-cap-pill">${esc(cp)}</span>`).join("")}
                </div>
                <div style="margin-top:16px;">
                  <a href="/businesses/${esc(sub.slug)}.html" class="btn btn-primary btn-sm">Open ${esc(sub.title)} Guide →</a>
                </div>
              </div>
            </article>`
      )
      .join("")}
        </div>
      </div>
    </section>`;

  // Standard 3-column subcategory grid for blueprint / sanctuary / editorial layouts
  const cardSubSection = `
    <section class="section section-surface">
      <div class="container">
        ${renderArchHead({ title: `${cat.shortTitle} Services`, icon: cat.icon })}
        <div class="categories-grid">
          ${cat.subcategories
      .map(
        (sub, sIdx) => `
            <article class="rich-sub-card reveal">
              <div class="rich-sub-media">
                <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" loading="lazy">
                <span class="card-badge"><span>${esc(cat.number)}.${sIdx + 1}</span> Service Guide</span>
              </div>
              <div class="rich-sub-body">
                <h3 class="card-title" style="font-size:1.12rem;"><a href="/businesses/${esc(sub.slug)}.html">${esc(sub.title)}</a></h3>
                <p class="card-desc" style="margin-top:8px;">${esc(sub.whatItMeans)}</p>
                <div class="rich-sub-caps" aria-label="Included capabilities">
                  ${sub.capabilities.slice(0, 4).map((cp) => `<span class="rich-sub-cap-pill">${esc(cp)}</span>`).join("")}
                </div>
                <div class="service-card-footer" style="margin-top:auto;padding-top:14px;">
                  <span class="card-meta">${sub.capabilities.length} Capabilities</span>
                  <a href="/businesses/${esc(sub.slug)}.html" class="card-link-cta">Explore Service →</a>
                </div>
              </div>
            </article>`
      )
      .join("")}
        </div>
      </div>
    </section>`;

  // Domain matrix layout varies between open typographic rows (editorial / sanctuary / dossier) vs blueprint numbered tracks
  const domainMatrixSection = `
    <section class="section ${theme.artDirection.patternClass}" style="background:#ffffff;">
      <div class="container">
        ${renderBracketHead({
    title: theme.domainSectionsTitle || `Core Capabilities in ${cat.shortTitle}`,
    href: `/contact.html?category=${encodeURIComponent(cat.slug)}`,
    icon: cat.icon,
  })}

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
                      <span class="promo-pillar-tag">Track ${String(dIdx + 1).padStart(2, "0")}</span>
                      <h3>${esc(it.title)}</h3>
                      <p>${esc(it.detail)}</p>
                    </article>`
          )
          .join("")}
                </div>`
    }

        ${renderSpecialSpotlight(theme)}
      </div>
    </section>`;

  const whyPartnerSection = `
    <section class="section section-slate">
      <div class="container">
        ${renderArchHead({
    title: `Why Partner With Scavex`,
    actionHref: `/contact.html?category=${encodeURIComponent(cat.slug)}`,
    icon: cat.icon,
  })}

        ${renderDomainDiagram(cat, theme)}

        <div class="promo-pillars-grid" style="margin-top:24px;">
          ${theme.valuePillars
      .map(
        (vp) => `
            <article class="promo-pillar-card reveal">
              <span class="promo-pillar-tag">${esc(vp.tag)}</span>
              <h3>${esc(vp.title)}</h3>
              <p>${esc(vp.desc)}</p>
            </article>`
      )
      .join("")}
        </div>
      </div>
    </section>`;

  const whoAndSynergySection = `
    <section class="section" style="background:#ffffff;">
      <div class="container">
        ${renderBracketHead({ title: `Who Scavex Serves`, href: "/industries.html", icon: cat.icon })}

        <div class="who-serves-grid">
          ${theme.whoItServes
      .map(
        (ws, wIdx) => `
            <article class="who-card reveal">
              <span class="eyebrow-pill" style="font-size:0.66rem;">Application Profile 0${wIdx + 1}</span>
              <h3 style="margin-top:10px;font-family:var(--font-display);font-size:1.02rem;font-weight:700;color:var(--ink-primary);">${esc(ws.role)}</h3>
              <p style="margin-top:7px;font-size:0.86rem;color:var(--ink-body);line-height:1.58;">${esc(ws.need)}</p>
            </article>`
      )
      .join("")}
        </div>

        <div style="margin-top:34px;">
          <p style="font-size:0.74rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:var(--div-badge);margin-bottom:12px;">
            Cross-Division Synergy · Connected Scavex Capabilities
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
              Discuss a ${esc(cat.shortTitle)} Mandate With Our Desk
            </h2>
            <p style="margin-top:8px;color:var(--ink-body);">Submit your objectives or technical requirements so our Udumalpet desk can connect the appropriate team.</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <a href="/contact.html?category=${encodeURIComponent(cat.slug)}" class="btn btn-primary">Send Categorised Enquiry →</a>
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
        ${renderBracketHead({ title: "Explore Other Business Categories", href: "/businesses/index.html", icon: "briefcase" })}
        <div class="categories-grid" style="margin-top:0;">
          ${relatedCats
      .map(
        (rc) => `
            <a href="/businesses/${esc(rc.slug)}.html" class="info-panel" style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
              <div>
                <p style="font-size:0.7rem;font-weight:800;color:var(--scavex-gold-deep);">CATEGORY ${esc(rc.number)}</p>
                <p style="font-weight:700;color:var(--ink-primary);margin-top:2px;">${esc(rc.title)}</p>
              </div>
              <span style="color:var(--scavex-green-accessible);font-weight:700;">→</span>
            </a>`
      )
      .join("")}
        </div>
      </div>
    </section>`;

  // Vary actual Section Order by Architecture so no two pages run the same rhythm!
  let sectionsFlow;
  if (layoutKey === "industrial-catalog" || layoutKey === "agriculture-landscape") {
    sectionsFlow = renderStorytellingNarrative(cat, theme) + alternatingSubSection + whyPartnerSection + domainMatrixSection + whoAndSynergySection + faqAndClosingSection;
  } else if (layoutKey === "cinema-storyboard" || layoutKey === "sports-vitality") {
    sectionsFlow = renderStorytellingNarrative(cat, theme) + renderGalleryBand(cat, theme) + domainMatrixSection + cardSubSection + whyPartnerSection + whoAndSynergySection + faqAndClosingSection;
  } else if (layoutKey === "astrology-sanctuary" || layoutKey === "social-foundation") {
    sectionsFlow = renderStorytellingNarrative(cat, theme) + domainMatrixSection + cardSubSection + renderGalleryBand(cat, theme) + whoAndSynergySection + whyPartnerSection + faqAndClosingSection;
  } else {
    sectionsFlow = renderStorytellingNarrative(cat, theme) + whyPartnerSection + domainMatrixSection + cardSubSection + renderGalleryBand(cat, theme) + whoAndSynergySection + faqAndClosingSection;
  }

  return `
  <div class="div-themed-scope ${motionCls}" data-div-theme="${esc(cat.slug)}" style="--div-accent:${theme.themeVars.accent};--div-soft:${theme.themeVars.accentSoft};--div-border:${theme.themeVars.accentBorder};--div-tint:${theme.themeVars.accentTint};--div-badge:${theme.themeVars.badgeText};">
    ${renderCategoryHero(cat, theme, totalCaps)}
    ${sectionsFlow}
  </div>`;
}
