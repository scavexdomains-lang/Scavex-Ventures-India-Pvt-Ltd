function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function pickSubArchetype(catSlug, subIdx) {
  const map = {
    "maritime-engineering": "naval-technical",
    "infrastructure-real-estate": "naval-technical",
    "technology-finance": subIdx === 1 ? "naval-technical" : "editorial-advisory",
    "cinema-media": "studio-story",
    "sports-wellness": "studio-story",
    "corporate-consulting": "editorial-advisory",
    "political-public-affairs": "editorial-advisory",
    "industrial-trade": "spec-catalog",
    "environmental-management": "spec-catalog",
    "astrology-spirituality": "sanctuary-guide",
    "agriculture-animal-husbandry": "sanctuary-guide",
    "social-development": "sanctuary-guide",
  };
  return map[catSlug] || "editorial-advisory";
}

function renderSubSchematic(cat, sub) {
  return `
  <div class="diagram-stage-box reveal">
    <div class="diagram-head">
      <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Service Delivery Roadmap · ${esc(sub.title)}</span>
      <span style="font-size:0.78rem;font-weight:700;color:var(--ink-muted);">${sub.capabilities.length} Capabilities Mapped</span>
    </div>
    <div class="diagram-steps-strip">
      ${[
        { k: "Stage 01", t: "Discovery", d: `Clarify your objectives and statutory parameters for ${sub.title.toLowerCase()}.` },
        { k: "Stage 02", t: "Scope & Design", d: "Structure an actionable execution plan, deliverables matrix, and timeline." },
        { k: "Stage 03", t: "Coordination", d: "Mobilise domain specialists, suppliers, technical reviewers, or operational units." },
        { k: "Stage 04", t: "Execution", d: "Deliver documented milestones with transparent handover and continuity support." },
      ]
        .map(
          (st) => `
        <div class="diagram-step-pill">
          <strong style="color:var(--div-badge);">${st.k} · ${st.t}</strong>
          <span>${esc(st.d)}</span>
        </div>`
        )
        .join("")}
    </div>
  </div>`;
}

export function composeSubcategoryPage({ cat, sub, subIdx, theme, helpers }) {
  const { renderArchHead, renderBracketHead, renderCenterHead, renderSpecialSpotlight } = helpers;
  const archetype = pickSubArchetype(cat.slug, subIdx);
  const motionCls = theme.artDirection.motionClass || "";
  const siblingSubs = cat.subcategories.filter((s) => s.slug !== sub.slug);
  const otherCats = helpers.allCategories.filter((c) => c.slug !== cat.slug).slice(0, 4);
  const featuredPillar = theme.valuePillars[subIdx % theme.valuePillars.length];

  const prevSub = subIdx > 0 ? cat.subcategories[subIdx - 1] : cat.subcategories[cat.subcategories.length - 1];
  const nextSub = subIdx < cat.subcategories.length - 1 ? cat.subcategories[subIdx + 1] : cat.subcategories[0];

  const breadcrumbs = `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li><a href="/index.html">Home</a></li>
        <li aria-hidden="true">›</li>
        <li><a href="/businesses/index.html">Our Businesses</a></li>
        <li aria-hidden="true">›</li>
        <li><a href="/businesses/${esc(cat.slug)}.html">${esc(cat.shortTitle)}</a></li>
        <li aria-hidden="true">›</li>
        <li aria-current="page">${esc(sub.title)}</li>
      </ol>
    </nav>`;

  const heroCtas = `
    <div class="hero-cta-row">
      <a href="/contact.html?category=${encodeURIComponent(cat.slug)}&subcategory=${encodeURIComponent(sub.slug)}" class="btn btn-primary">
        Enquire About This Service →
      </a>
      <a href="/businesses/${esc(cat.slug)}.html" class="btn btn-secondary">
        ← Back to ${esc(cat.shortTitle)}
      </a>
      ${
        sub.externalUrl
          ? `<a href="${esc(sub.externalUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-dark-ink">Visit Josiyar.in ↗</a>`
          : ""
      }
    </div>`;

  // Bespoke Subcategory Hero per Archetype
  let subHero;
  if (archetype === "studio-story") {
    subHero = `
    <section class="div-hero-shell ${theme.artDirection.patternClass}">
      <div class="container" style="position:relative;z-index:2;">
        <div class="div-hero-center-top">
          <div style="display:flex;justify-content:center;">${breadcrumbs}</div>
          <span class="eyebrow-pill"><span class="eyebrow-dot"></span>${esc(cat.number)}.${subIdx + 1} · ${esc(cat.shortTitle)}</span>
          <h1 class="hero-title" style="font-size:clamp(1.9rem,3.8vw,2.9rem);"><span class="text-brand-gradient">${esc(sub.title)}</span></h1>
          <p class="hero-desc" style="margin-inline:auto;">${esc(sub.summary)}</p>
          <div class="hero-cta-row" style="justify-content:center;">
            <a href="/contact.html?category=${encodeURIComponent(cat.slug)}&subcategory=${encodeURIComponent(sub.slug)}" class="btn btn-primary">Enquire About This Service →</a>
            <a href="/businesses/${esc(cat.slug)}.html" class="btn btn-secondary">← Back to ${esc(cat.shortTitle)}</a>
          </div>
        </div>
        <div class="div-showcase-panorama">
          <div class="div-showcase-panorama-img">
            <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" fetchpriority="high">
            <span class="collage-tag-top">${esc(sub.title)}</span>
          </div>
          <div class="div-showcase-strip">
            <div class="div-showcase-mini"><strong>Capabilities</strong><p>${sub.capabilities.length} Structured Offerings</p></div>
            <div class="div-showcase-mini"><strong>Applications</strong><p>${sub.applications.length} Client Use Cases</p></div>
            <div class="div-showcase-mini"><strong>Division</strong><p>${esc(cat.shortTitle)}</p></div>
          </div>
        </div>
      </div>
    </section>`;
  } else if (archetype === "spec-catalog") {
    const partnerImg = siblingSubs[0]?.image || cat.image;
    const partnerAlt = siblingSubs[0]?.imageAlt || cat.imageAlt;
    subHero = `
    <section class="div-hero-shell ${theme.artDirection.patternClass}">
      <div class="container split-grid" style="position:relative;z-index:2;">
        <div>
          ${breadcrumbs}
          <span class="eyebrow-pill"><span class="eyebrow-dot"></span>${esc(cat.number)}.${subIdx + 1} · Product &amp; Supply Spec</span>
          <h1 class="hero-title" style="font-size:clamp(1.85rem,3.5vw,2.75rem);"><span class="text-brand-gradient">${esc(sub.title)}</span></h1>
          <p class="hero-desc">${esc(sub.summary)}</p>
          ${heroCtas}
        </div>
        <div class="div-mosaic-grid">
          <div class="div-mosaic-primary">
            <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" fetchpriority="high">
            <span class="collage-caption"><span>${esc(sub.title)}</span><span style="color:var(--div-badge);">${sub.capabilities.length} Verticals</span></span>
          </div>
          <div class="div-mosaic-tile">
            <img src="${esc(partnerImg)}" alt="${esc(partnerAlt)}" loading="eager">
            <span class="collage-caption"><span>${esc(cat.shortTitle)}</span></span>
          </div>
          <div class="div-mosaic-tile" style="display:flex;align-items:center;justify-content:center;background:var(--div-soft);padding:12px;text-align:center;">
            <div>
              <strong style="display:block;font-family:var(--font-display);font-size:1.15rem;color:var(--div-badge);">Tirupur Hub</strong>
              <span style="font-size:0.74rem;font-weight:700;color:var(--ink-secondary);">Domestic &amp; Export Coordination</span>
            </div>
          </div>
        </div>
      </div>
    </section>`;
  } else if (archetype === "sanctuary-guide") {
    subHero = `
    <section class="div-hero-shell ${theme.artDirection.patternClass}">
      <div class="container split-grid" style="position:relative;z-index:2;">
        <div class="media-frame">
          <div class="media-frame-inner">
            <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" fetchpriority="high">
            <span class="collage-tag-top">${esc(cat.shortTitle)}</span>
          </div>
        </div>
        <div>
          ${breadcrumbs}
          <span class="eyebrow-pill"><span class="eyebrow-dot"></span>${esc(cat.number)}.${subIdx + 1} · Guided Service</span>
          <h1 class="hero-title" style="font-size:clamp(1.85rem,3.5vw,2.75rem);">${esc(sub.title)}</h1>
          <p class="hero-desc">${esc(sub.summary)}</p>
          ${heroCtas}
        </div>
      </div>
    </section>`;
  } else {
    // naval-technical or editorial-advisory
    subHero = `
    <section class="div-hero-shell ${theme.artDirection.patternClass}">
      <div class="container split-grid" style="position:relative;z-index:2;">
        <div>
          ${breadcrumbs}
          <span class="eyebrow-pill"><span class="eyebrow-dot"></span>${esc(cat.number)}.${subIdx + 1} · ${esc(theme.heroLabel)}</span>
          <h1 class="hero-title" style="font-size:clamp(1.85rem,3.5vw,2.75rem);"><span class="text-brand-gradient">${esc(sub.title)}</span></h1>
          <p class="hero-desc">${esc(sub.summary)}</p>
          ${heroCtas}
        </div>
        <div class="div-blueprint-stage">
          <div class="media-frame-inner">
            <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" fetchpriority="high">
            <span class="collage-tag-top">${esc(cat.shortTitle)}</span>
          </div>
          <div class="div-blueprint-spec-bar">
            <div class="div-blueprint-stat"><strong>${sub.capabilities.length} Capabilities</strong><span>Scope Activities</span></div>
            <div class="div-blueprint-stat"><strong>${sub.applications.length} Scenarios</strong><span>Practical Applications</span></div>
          </div>
        </div>
      </div>
    </section>`;
  }

  return `
  <div class="div-themed-scope ${motionCls}" data-div-theme="${esc(cat.slug)}" style="--div-accent:${theme.themeVars.accent};--div-soft:${theme.themeVars.accentSoft};--div-border:${theme.themeVars.accentBorder};--div-tint:${theme.themeVars.accentTint};--div-badge:${theme.themeVars.badgeText};">
    ${subHero}

    <!-- 3-PART PROMOTIONAL STORYTELLING: WHAT IS THIS INDUSTRY / WHAT SCAVEX OFFERS / WHY CONTACT SCAVEX -->
    <section class="section" style="background:#ffffff;">
      <div class="container">
        ${renderArchHead({ title: "Service Overview", icon: cat.icon })}
        <div class="editorial-split">
          <article class="editorial-col-lead reveal">
            <span class="eyebrow-pill"><span class="eyebrow-dot"></span>What Is This Activity?</span>
            <h2 class="editorial-h2">Understanding ${esc(sub.title)}</h2>
            <p class="editorial-p">${esc(sub.whatItMeans)}</p>
            <p class="editorial-p" style="margin-top:12px;">${esc(theme.whatIndustryInvolves)}</p>
          </article>

          <article class="editorial-col-body reveal">
            <span class="eyebrow-pill" style="background:var(--div-soft);">What Does Scavex Offer?</span>
            <h3 class="editorial-h3">Scavex Scope &amp; Why Engage Our Team</h3>
            <p class="editorial-p">${esc(sub.whatScavexOffers)}</p>
            <div style="margin-top:16px;padding:14px 16px;border-radius:12px;background:var(--div-tint);border:1px solid var(--div-border);">
              <p style="font-size:0.72rem;font-weight:800;text-transform:uppercase;color:var(--div-badge);">${esc(featuredPillar.tag)}</p>
              <p style="margin-top:4px;font-size:0.94rem;font-weight:700;color:var(--ink-primary);">${esc(featuredPillar.title)}</p>
              <p style="margin-top:4px;font-size:0.86rem;color:var(--ink-body);line-height:1.58;">${esc(featuredPillar.desc)}</p>
            </div>
          </article>
        </div>

        ${renderSpecialSpotlight(theme)}
      </div>
    </section>

    <!-- CAPABILITIES & REAL-WORLD APPLICATIONS -->
    <section class="section section-surface">
      <div class="container">
        ${renderBracketHead({ title: "Capabilities & Applications", icon: cat.icon })}

        <div class="split-grid" style="align-items:start;">
          <div class="info-panel reveal">
            <h3 style="font-family:var(--font-display);font-size:1.25rem;font-weight:700;">Individual Capabilities Included</h3>
            <div class="activity-grid" style="margin-top:16px;">
              ${sub.capabilities
                .map(
                  (cap, cIdx) => `
                <div class="activity-chip">
                  <span style="display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:26px;border-radius:7px;background:var(--div-soft);color:var(--div-badge);font-size:0.72rem;font-weight:800;flex-shrink:0;">0${cIdx + 1}</span>
                  <span>${esc(cap)}</span>
                </div>`
                )
                .join("")}
            </div>
          </div>

          <div class="info-panel reveal">
            <h3 style="font-family:var(--font-display);font-size:1.25rem;font-weight:700;">Business Applications</h3>
            <div style="margin-top:16px;display:flex;flex-direction:column;gap:10px;">
              ${sub.applications
                .map(
                  (app, aIdx) => `
                <div style="border-radius:12px;border:1px solid var(--div-border);background:var(--div-tint);padding:14px 16px;">
                  <p style="font-size:0.7rem;font-weight:800;color:var(--div-badge);text-transform:uppercase;">Application Scenario 0${aIdx + 1}</p>
                  <p style="margin-top:4px;font-weight:600;color:var(--ink-primary);font-size:0.92rem;">${esc(app)}</p>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- METHODOLOGY & SCHEMATIC -->
    <section class="section" style="background:#ffffff;">
      <div class="container">
        ${renderCenterHead({ title: `Execution Workflow`, icon: cat.icon })}

        ${renderSubSchematic(cat, sub)}

        <div style="margin-top:40px;">
          <p style="font-size:0.74rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:var(--div-badge);margin-bottom:14px;">
            Common Questions · ${esc(cat.shortTitle)}
          </p>
          <div class="faq-stack" style="max-width:100%;">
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
        </div>

        <!-- PREV / NEXT SERVICE NAVIGATION BAR -->
        ${
          cat.subcategories.length > 1
            ? `
        <nav class="sub-prev-next-bar reveal" aria-label="Adjacent services in ${esc(cat.shortTitle)}">
          <a href="/businesses/${esc(prevSub.slug)}.html" class="sub-nav-card">
            <span class="sub-nav-dir">← Previous Service</span>
            <strong>${esc(prevSub.title)}</strong>
          </a>
          <a href="/businesses/${esc(cat.slug)}.html" class="sub-nav-center">
            <span>All ${cat.subcategories.length} Services</span>
            <strong>${esc(cat.shortTitle)}</strong>
          </a>
          <a href="/businesses/${esc(nextSub.slug)}.html" class="sub-nav-card is-right">
            <span class="sub-nav-dir">Next Service →</span>
            <strong>${esc(nextSub.title)}</strong>
          </a>
        </nav>`
            : ""
        }

        ${
          siblingSubs.length > 0
            ? `
        <div style="margin-top:52px;">
          ${renderBracketHead({ title: `More in ${cat.shortTitle}`, href: `/businesses/${cat.slug}.html`, icon: cat.icon })}
          <div class="categories-grid">
            ${siblingSubs
              .slice(0, 3)
              .map(
                (sib) => `
              <article class="service-card">
                <div class="service-card-banner"><img src="${esc(sib.image)}" alt="${esc(sib.imageAlt)}" loading="lazy"></div>
                <div class="service-card-body">
                  <h3 class="card-title"><a href="/businesses/${esc(sib.slug)}.html">${esc(sib.title)}</a></h3>
                  <p class="card-desc">${esc(sib.summary)}</p>
                  <div class="service-card-footer">
                    <span class="card-meta">${sib.capabilities.length} Capabilities</span>
                    <a href="/businesses/${esc(sib.slug)}.html" class="card-link-cta">View Details →</a>
                  </div>
                </div>
              </article>`
              )
              .join("")}
          </div>
        </div>`
            : ""
        }

        <div style="margin-top:42px;">
          <p style="font-size:0.75rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:var(--ink-muted);margin-bottom:12px;">Connected Scavex Divisions</p>
          <div class="synergy-grid" style="margin-bottom:18px;">
            ${theme.synergies
              .map(
                (syn) => `
              <a href="/businesses/${esc(syn.slug)}.html" class="synergy-card">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                  <strong style="font-family:var(--font-display);font-size:0.94rem;color:var(--ink-primary);">${esc(syn.title)}</strong>
                  <span style="color:var(--div-badge);font-weight:800;">→</span>
                </div>
                <p style="margin-top:5px;font-size:0.82rem;color:var(--ink-body);">${esc(syn.note)}</p>
              </a>`
              )
              .join("")}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            ${otherCats.map((oc) => `<a href="/businesses/${esc(oc.slug)}.html" class="btn btn-mint btn-sm">${esc(oc.number)}. ${esc(oc.shortTitle)} →</a>`).join("")}
          </div>
        </div>

        <div class="about-showcase-card" style="margin-top:44px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px;">
          <div style="max-width:620px;">
            <h2 style="font-family:var(--font-display);font-size:1.6rem;font-weight:700;">Ready to Discuss ${esc(sub.title)}?</h2>
            <p style="margin-top:8px;color:var(--ink-body);">Submit an enquiry tagged directly to ${esc(sub.title)} so our team responds accurately.</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <a href="/contact.html?category=${encodeURIComponent(cat.slug)}&subcategory=${encodeURIComponent(sub.slug)}" class="btn btn-primary">Contact Scavex Team →</a>
            <a href="tel:+919363065266" class="btn btn-secondary">Call +91 93630 65266</a>
          </div>
        </div>

        <div class="disclaimer-box" style="margin-top:28px;">
          <strong>Legal &amp; Regulatory Disclaimer:</strong> ${esc(cat.disclaimer)}
        </div>
      </div>
    </section>
  </div>`;
}
