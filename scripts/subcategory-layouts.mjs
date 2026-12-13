import { CATEGORY_BLUEPRINTS_39 } from "./blueprints-39.mjs";
import { renderCategoryVisualModule, renderRichVisualGallery } from "./visual-widgets.mjs";

function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function subLabel(s) {
  return (s && (s.shortTitle || s.title)) || "";
}

function getSubGfxStyle(catSlug) {
  switch (catSlug) {
    case "maritime-engineering":
    case "infrastructure-real-estate":
      return "blueprint-draft";
    case "cinema-media":
    case "sports-wellness":
      return "cinema-frames";
    case "astrology-spirituality":
      return "sanctuary-ornate";
    case "technology-finance":
      return "tech-network";
    case "industrial-trade":
    case "agriculture-animal-husbandry":
    case "environmental-management":
    case "social-development":
      return "industrial-organic";
    case "corporate-consulting":
    case "political-public-affairs":
    default:
      return "editorial-serif";
  }
}

/* Subtle light-UI SVG hairline ornament tailored per blueprint graphicElement */
function renderGraphicMotif(graphicElement) {
  switch (graphicElement) {
    case "naval-lines":
      return `<svg class="sub-motif-svg" viewBox="0 0 280 72" fill="none" aria-hidden="true">
        <path d="M12 48 C 70 18, 175 18, 268 48" stroke="currentColor" stroke-width="1.2" opacity="0.32"/>
        <path d="M24 56 C 85 32, 170 32, 256 56" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.24"/>
        <line x1="12" y1="62" x2="268" y2="62" stroke="currentColor" stroke-width="0.9" opacity="0.2"/>
        <circle cx="96" cy="34" r="2.5" fill="currentColor" opacity="0.45"/>
        <circle cx="188" cy="34" r="2.5" fill="currentColor" opacity="0.45"/>
      </svg>`;
    case "celestial-arc":
      return `<svg class="sub-motif-svg" viewBox="0 0 180 84" fill="none" aria-hidden="true">
        <circle cx="90" cy="42" r="34" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" opacity="0.28"/>
        <circle cx="90" cy="42" r="20" stroke="currentColor" stroke-width="1" opacity="0.2"/>
        <line x1="36" y1="42" x2="144" y2="42" stroke="currentColor" stroke-width="0.8" opacity="0.18"/>
        <circle cx="124" cy="42" r="3" fill="currentColor" opacity="0.45"/>
        <circle cx="90" cy="8" r="2.5" fill="currentColor" opacity="0.4"/>
      </svg>`;
    case "digital-lattice":
      return `<svg class="sub-motif-svg" viewBox="0 0 220 68" fill="none" aria-hidden="true">
        <polyline points="12,50 64,22 118,40 168,14 208,32" stroke="currentColor" stroke-width="1.2" opacity="0.34"/>
        <line x1="12" y1="58" x2="208" y2="58" stroke="currentColor" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.22"/>
        <rect x="61" y="19" width="6" height="6" fill="currentColor" opacity="0.4"/>
        <rect x="165" y="11" width="6" height="6" fill="currentColor" opacity="0.4"/>
      </svg>`;
    case "elevation-rule":
      return `<svg class="sub-motif-svg" viewBox="0 0 260 64" fill="none" aria-hidden="true">
        <polyline points="16,52 16,24 88,24 88,12 166,12 166,30 244,30 244,52" stroke="currentColor" stroke-width="1.1" opacity="0.3"/>
        <line x1="8" y1="52" x2="252" y2="52" stroke="currentColor" stroke-width="1" opacity="0.22"/>
        <line x1="88" y1="12" x2="88" y2="52" stroke="currentColor" stroke-width="0.75" stroke-dasharray="2 3" opacity="0.22"/>
      </svg>`;
    case "circular-track":
      return `<svg class="sub-motif-svg" viewBox="0 0 160 72" fill="none" aria-hidden="true">
        <path d="M48 16 A 24 24 0 1 1 32 48" stroke="currentColor" stroke-width="1.3" opacity="0.35"/>
        <path d="M112 56 A 24 24 0 1 1 128 24" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.28"/>
        <polyline points="26,48 32,48 34,41" stroke="currentColor" stroke-width="1.2" opacity="0.4"/>
      </svg>`;
    case "film-strip-crop":
      return `<svg class="sub-motif-svg" viewBox="0 0 240 42" fill="none" aria-hidden="true">
        <rect x="8" y="8" width="224" height="26" rx="3" stroke="currentColor" stroke-width="1" opacity="0.25"/>
        <line x1="64" y1="8" x2="64" y2="34" stroke="currentColor" stroke-width="0.9" opacity="0.2"/>
        <line x1="120" y1="8" x2="120" y2="34" stroke="currentColor" stroke-width="0.9" opacity="0.2"/>
        <line x1="176" y1="8" x2="176" y2="34" stroke="currentColor" stroke-width="0.9" opacity="0.2"/>
      </svg>`;
    case "botanical-grid":
      return `<svg class="sub-motif-svg" viewBox="0 0 200 64" fill="none" aria-hidden="true">
        <path d="M20 52 Q 70 16, 120 34 T 188 18" stroke="currentColor" stroke-width="1.2" opacity="0.32"/>
        <line x1="20" y1="52" x2="188" y2="52" stroke="currentColor" stroke-width="0.8" opacity="0.2"/>
        <circle cx="120" cy="34" r="2.5" fill="currentColor" opacity="0.4"/>
      </svg>`;
    case "kinetic-wave":
      return `<svg class="sub-motif-svg" viewBox="0 0 240 56" fill="none" aria-hidden="true">
        <path d="M10 34 C 55 10, 105 52, 155 24 C 185 8, 212 28, 232 20" stroke="currentColor" stroke-width="1.3" opacity="0.34"/>
        <path d="M10 42 C 55 18, 105 56, 155 32 C 185 16, 212 36, 232 28" stroke="currentColor" stroke-width="0.9" opacity="0.2"/>
      </svg>`;
    case "civic-grid":
    case "foundation-frame":
    case "industrial-spec-frame":
    case "architectural-rule":
    default:
      return `<svg class="sub-motif-svg" viewBox="0 0 220 48" fill="none" aria-hidden="true">
        <line x1="0" y1="16" x2="220" y2="16" stroke="currentColor" stroke-width="1" opacity="0.26"/>
        <line x1="0" y1="32" x2="148" y2="32" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.22"/>
        <rect x="0" y="13" width="6" height="6" fill="currentColor" opacity="0.45"/>
      </svg>`;
  }
}

/* Render breadcrumb strip shared cleanly across hero archetypes */
function renderBreadcrumb(cat, sub) {
  return `
  <nav class="sub-breadcrumb" aria-label="Breadcrumb">
    <a href="/">Home</a>
    <span aria-hidden="true">/</span>
    <a href="/index.html#what-we-offer">Our Services</a>
    <span aria-hidden="true">/</span>
    <a href="/businesses/${esc(cat.slug)}.html">${esc(cat.shortTitle)}</a>
    <span aria-hidden="true">/</span>
    <span class="crumb-current">${esc(subLabel(sub))}</span>
  </nav>`;
}

/* All 12 distinct Hero Archetypes defined in blueprints-39.mjs */
function renderHeroByArchetype({ cat, sub, sibling, bp, theme }) {
  const breadcrumb = renderBreadcrumb(cat, sub);
  const motif = renderGraphicMotif(bp.graphicElement);
  const siblings = cat.subcategories.filter((s) => s.slug !== sub.slug);
  const partner = siblings[0] || sibling || sub;
  const enquiryHref = `/contact.html?category=${encodeURIComponent(cat.slug)}&subcategory=${encodeURIComponent(sub.slug)}`;
  const externalBtn = sub.externalUrl
    ? `<a href="${esc(sub.externalUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Visit Platform →</a>`
    : `<a href="/businesses/${esc(cat.slug)}.html" class="btn btn-secondary">← ${esc(cat.shortTitle)}</a>`;

  const actionRow = `
  <div class="sub-hero-actions">
    <a href="${enquiryHref}" class="btn btn-primary">${esc(bp.ctaLabel)} →</a>
    ${externalBtn}
  </div>`;

  switch (bp.heroArchetype) {
    /* 1. Editorial Oversized (Large corporate editorial lead + crisp framed photo strip below) */
    case "editorial-oversized":
      return `
      <section class="sub-hero sub-hero-editorial-oversized ${esc(theme.artDirection.patternClass)}">
        <div class="container">
          ${breadcrumb}
          <div class="sub-eo-grid">
            <div class="sub-eo-left reveal">
              <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Division ${esc(cat.number)} · ${esc(cat.shortTitle)}</span>
              <h1 class="sub-eo-h1">${esc(sub.title)}</h1>
              <p class="sub-eo-lead">${esc(sub.intro)}</p>
              ${actionRow}
            </div>
            <aside class="sub-eo-brief reveal">
              <span class="sub-brief-kicker">Executive Focus</span>
              <p class="sub-brief-q">${esc(bp.visitorQuestion)}</p>
              <div class="sub-brief-meta">
                <span><strong>Designed For:</strong> ${esc(bp.targetAudience)}</span>
                <span><strong>Scope:</strong> ${sub.capabilities.length} Structured Capabilities</span>
              </div>
              ${motif}
            </aside>
          </div>
          <div class="sub-eo-media reveal">
            <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" fetchpriority="high" />
          </div>
        </div>
      </section>`;

    /* 2. Split Photographic (Clean 50/50 split stage with structured light column and full-height media) */
    case "split-photographic":
      return `
      <section class="sub-hero sub-hero-split-photographic ${esc(theme.artDirection.patternClass)}">
        <div class="container">
          ${breadcrumb}
          <div class="sub-sp-grid">
            <div class="sub-sp-copy reveal">
              <span class="eyebrow-pill"><span class="eyebrow-dot"></span>${esc(cat.shortTitle)} Advisory</span>
              <h1 class="sub-hero-title">${esc(sub.title)}</h1>
              <p class="sub-hero-intro">${esc(sub.intro)}</p>
              <div class="sub-sp-callout">
                <strong>Primary Consideration</strong>
                <p>${esc(bp.visitorQuestion)}</p>
              </div>
              ${actionRow}
              ${motif}
            </div>
            <div class="sub-sp-frame reveal">
              <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" fetchpriority="high" />
              <div class="sub-sp-caption">
                <span>${esc(cat.title)}</span>
                <strong>${sub.capabilities.length} Capabilities</strong>
              </div>
            </div>
          </div>
        </div>
      </section>`;

    /* 3. Asymmetric Collage (Primary visual + sibling cross-link frame + floating light inquiry panel) */
    case "asymmetric-collage":
      return `
      <section class="sub-hero sub-hero-asymmetric-collage ${esc(theme.artDirection.patternClass)}">
        <div class="container">
          ${breadcrumb}
          <div class="sub-ac-grid">
            <div class="sub-ac-copy reveal">
              <span class="eyebrow-pill"><span class="eyebrow-dot"></span>${esc(cat.shortTitle)} Portfolio</span>
              <h1 class="sub-hero-title">${esc(sub.title)}</h1>
              <p class="sub-hero-intro">${esc(sub.intro)}</p>
              <p class="sub-ac-promo">${esc(bp.promotionalMessage)}</p>
              ${actionRow}
            </div>
            <div class="sub-ac-stack reveal">
              <figure class="sub-ac-main-img">
                <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" fetchpriority="high" />
              </figure>
              <div class="sub-ac-bottom-row">
                <figure class="sub-ac-sub-img">
                  <img src="${esc(partner.image)}" alt="${esc(partner.imageAlt)}" loading="lazy" />
                </figure>
                <div class="sub-ac-note-card">
                  <span>Who This Serves</span>
                  <strong>${esc(bp.targetAudience)}</strong>
                  <a href="/businesses/${esc(partner.slug)}.html">Related: ${esc(subLabel(partner))} →</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>`;

    /* 4. Panoramic Light (Wide bright landscape image crowned by light frosted architectural bar) */
    case "panoramic-light":
      return `
      <section class="sub-hero sub-hero-panoramic-light ${esc(theme.artDirection.patternClass)}">
        <div class="container">
          ${breadcrumb}
          <div class="sub-pl-banner reveal">
            <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" fetchpriority="high" />
            <div class="sub-pl-frosted">
              <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Division ${esc(cat.number)} · ${esc(cat.shortTitle)}</span>
              <h1 class="sub-hero-title">${esc(sub.title)}</h1>
              <p class="sub-hero-intro">${esc(sub.intro)}</p>
              ${actionRow}
            </div>
          </div>
          <div class="sub-pl-strip reveal">
            <div><span>Target Audience</span><strong>${esc(bp.targetAudience)}</strong></div>
            <div><span>Core Focus</span><strong>${esc(bp.visitorQuestion)}</strong></div>
            <div>${motif}</div>
          </div>
        </div>
      </section>`;

    /* 5. Typo-Led Minimal (Clean executive Swiss typographic headline band + hairline spec bar + image below) */
    case "typo-led-minimal":
      return `
      <section class="sub-hero sub-hero-typo-led sub-hero-typo-led-minimal ${esc(theme.artDirection.patternClass)}">
        <div class="container">
          ${breadcrumb}
          <div class="sub-tl-header reveal">
            <div class="sub-tl-eyebrow-row">
              <span class="eyebrow-pill"><span class="eyebrow-dot"></span>${esc(cat.title)}</span>
              ${motif}
            </div>
            <h1 class="sub-tl-h1">${esc(sub.title)}</h1>
            <div class="sub-tl-cols">
              <p class="sub-hero-intro">${esc(sub.intro)}</p>
              <div class="sub-tl-right">
                <p class="sub-tl-q">${esc(bp.visitorQuestion)}</p>
                ${actionRow}
              </div>
            </div>
          </div>
          <div class="sub-tl-frame reveal">
            <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" fetchpriority="high" />
          </div>
        </div>
      </section>`;

    /* 6. Floating Layered (Soft light architectural plate resting across sharp industrial/editorial canvas) */
    case "floating-layered":
      return `
      <section class="sub-hero sub-hero-floating-layered ${esc(theme.artDirection.patternClass)}">
        <div class="container">
          ${breadcrumb}
          <div class="sub-fl-stage">
            <div class="sub-fl-photo reveal">
              <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" fetchpriority="high" />
            </div>
            <div class="sub-fl-card reveal">
              <span class="eyebrow-pill"><span class="eyebrow-dot"></span>${esc(cat.shortTitle)} Practice</span>
              <h1 class="sub-hero-title">${esc(sub.title)}</h1>
              <p class="sub-hero-intro">${esc(sub.intro)}</p>
              <div class="sub-fl-aud">
                <span>Intended Stakeholders:</span>
                <strong>${esc(bp.targetAudience)}</strong>
              </div>
              ${actionRow}
              ${motif}
            </div>
          </div>
        </div>
      </section>`;

    /* 7. Technical Blueprint (Precision light marine/engineering specification layout with coordinate grid) */
    case "technical-blueprint":
      return `
      <section class="sub-hero sub-hero-technical-blueprint pattern-blueprint">
        <div class="container">
          ${breadcrumb}
          <div class="sub-tb-sheet reveal">
            <div class="sub-tb-topbar">
              <span>SPEC // DIV-${esc(cat.number)} / ${esc(subLabel(sub).toUpperCase())}</span>
              <span>SCAVEX ENGINEERING & COORDINATION INTERFACE</span>
            </div>
            <div class="sub-tb-grid">
              <div class="sub-tb-copy">
                <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Technical Practice</span>
                <h1 class="sub-hero-title">${esc(sub.title)}</h1>
                <p class="sub-hero-intro">${esc(sub.intro)}</p>
                <div class="sub-tb-specs">
                  <div><span>Focus Area</span><strong>${esc(cat.shortTitle)}</strong></div>
                  <div><span>Capabilities</span><strong>${sub.capabilities.length} Technical Items</strong></div>
                  <div><span>Application Sectors</span><strong>${sub.applications.length} Industry Contexts</strong></div>
                </div>
                ${actionRow}
              </div>
              <div class="sub-tb-media">
                <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" fetchpriority="high" />
                <div class="sub-tb-motif-bar">${motif}</div>
              </div>
            </div>
          </div>
        </div>
      </section>`;

    /* 8. Magazine Cover (Balanced cultural/editorial masthead framing centered display heading + clean photography) */
    case "magazine-cover":
      return `
      <section class="sub-hero sub-hero-magazine-cover ${esc(theme.artDirection.patternClass)}">
        <div class="container">
          ${breadcrumb}
          <div class="sub-mc-head reveal">
            <span class="eyebrow-pill"><span class="eyebrow-dot"></span>${esc(cat.title)}</span>
            <h1 class="sub-mc-h1">${esc(sub.title)}</h1>
            <p class="sub-mc-sub">${esc(sub.intro)}</p>
            <div class="sub-mc-motif">${motif}</div>
          </div>
          <div class="sub-mc-spread reveal">
            <div class="sub-mc-img">
              <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" fetchpriority="high" />
            </div>
            <div class="sub-mc-aside">
              <span>Editorial Briefing</span>
              <h3>${esc(bp.visitorQuestion)}</h3>
              <p>${esc(bp.promotionalMessage)}</p>
              ${actionRow}
            </div>
          </div>
        </div>
      </section>`;

    /* 9. Layered Duo Photos (Twin overlapping clean light frames pairing active subject and complementary stream) */
    case "layered-duo-photos":
      return `
      <section class="sub-hero sub-hero-layered-duo sub-hero-layered-duo-photos ${esc(theme.artDirection.patternClass)}">
        <div class="container">
          ${breadcrumb}
          <div class="sub-ld-grid">
            <div class="sub-ld-copy reveal">
              <span class="eyebrow-pill"><span class="eyebrow-dot"></span>${esc(cat.shortTitle)} Practice</span>
              <h1 class="sub-hero-title">${esc(sub.title)}</h1>
              <p class="sub-hero-intro">${esc(sub.intro)}</p>
              <div class="sub-ld-quote">${esc(bp.promotionalMessage)}</div>
              ${actionRow}
            </div>
            <div class="sub-ld-photos reveal">
              <div class="sub-ld-back">
                <img src="${esc(partner.image)}" alt="${esc(partner.imageAlt)}" loading="lazy" />
              </div>
              <div class="sub-ld-front">
                <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" fetchpriority="high" />
              </div>
              ${motif}
            </div>
          </div>
        </div>
      </section>`;

    /* 10. Horizontal Reel (Widescreen cinema/workflow stage with frame bar + process preview) */
    case "horizontal-reel":
      return `
      <section class="sub-hero sub-hero-horizontal-reel ${esc(theme.artDirection.patternClass)}">
        <div class="container">
          ${breadcrumb}
          <div class="sub-hr-top reveal">
            <div>
              <span class="eyebrow-pill"><span class="eyebrow-dot"></span>${esc(cat.shortTitle)} Workflow</span>
              <h1 class="sub-hero-title">${esc(sub.title)}</h1>
            </div>
            <p class="sub-hero-intro">${esc(sub.intro)}</p>
          </div>
          <div class="sub-hr-frame reveal">
            <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" fetchpriority="high" />
          </div>
          <div class="sub-hr-bar reveal">
            <div class="sub-hr-caps">
              ${sub.capabilities
                .slice(0, 4)
                .map((cap, idx) => `<span class="sub-hr-chip"><b>0${idx + 1}</b> ${esc(cap)}</span>`)
                .join("")}
            </div>
            ${actionRow}
          </div>
        </div>
      </section>`;

    /* 11. Vertical Process Hero (Left vertical numbered roadmap rail beside clean focal portrait/frame) */
    case "vertical-process-hero":
      return `
      <section class="sub-hero sub-hero-vertical-process sub-hero-vertical-process-hero ${esc(theme.artDirection.patternClass)}">
        <div class="container">
          ${breadcrumb}
          <div class="sub-vp-grid">
            <div class="sub-vp-left reveal">
              <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Structured Execution</span>
              <h1 class="sub-hero-title">${esc(sub.title)}</h1>
              <p class="sub-hero-intro">${esc(sub.intro)}</p>
              <ol class="sub-vp-steps">
                ${sub.capabilities
                  .slice(0, 3)
                  .map((cap, idx) => `<li><span>0${idx + 1}</span><strong>${esc(cap)}</strong></li>`)
                  .join("")}
              </ol>
              ${actionRow}
            </div>
            <div class="sub-vp-right reveal">
              <div class="sub-vp-img">
                <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" fetchpriority="high" />
              </div>
              <div class="sub-vp-foot">
                <span>Who Engages Us</span>
                <p>${esc(bp.targetAudience)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>`;

    /* 12. Product Spotlight Hero (Bright showcase mat for machinery/materials/inputs with side dossier) */
    case "product-spotlight-hero":
    default:
      return `
      <section class="sub-hero sub-hero-product-spotlight sub-hero-product-spotlight-hero ${esc(theme.artDirection.patternClass)}">
        <div class="container">
          ${breadcrumb}
          <div class="sub-ps-shell reveal">
            <div class="sub-ps-media">
              <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" fetchpriority="high" />
            </div>
            <div class="sub-ps-dossier">
              <span class="eyebrow-pill"><span class="eyebrow-dot"></span>${esc(cat.shortTitle)} Portfolio</span>
              <h1 class="sub-hero-title">${esc(sub.title)}</h1>
              <p class="sub-hero-intro">${esc(sub.intro)}</p>
              <dl class="sub-ps-ledger">
                <div><dt>Target Stakeholders</dt><dd>${esc(bp.targetAudience)}</dd></div>
                <div><dt>Key Industry Question</dt><dd>${esc(bp.visitorQuestion)}</dd></div>
                <div><dt>Division Track</dt><dd>Division ${esc(cat.number)} — ${esc(cat.title)}</dd></div>
              </dl>
              ${actionRow}
              ${motif}
            </div>
          </div>
        </div>
      </section>`;
  }
}

/* Interactive Experience Module tailored to bp.interactiveMode */
function renderSubInteractiveModule(cat, sub, bp) {
  const label = subLabel(sub);
  const caps = sub.capabilities || [];
  const apps = sub.applications || [];
  const enquiryBase = `/contact.html?category=${encodeURIComponent(cat.slug)}&subcategory=${encodeURIComponent(sub.slug)}`;

  if (bp.interactiveMode === "phase-switcher") {
    const phases = [
      {
        title: "01 · Scope & Requirement Framing",
        detail: `Establish initial operational criteria, technical constraints, and stakeholder expectations around ${label.toLowerCase()}.`,
        focus: caps[0] || sub.title,
      },
      {
        title: "02 · Technical & Commercial Structuring",
        detail: bp.approach,
        focus: caps[1] || sub.whatScavexOffers,
      },
      {
        title: "03 · Specialist Coordination",
        detail: `Align documentation, vendor schedules, institutional communications, or partner reviews under structured Scavex coordination.`,
        focus: caps[2] || apps[0] || "Cross-functional Delivery",
      },
      {
        title: "04 · Handover & Ongoing Support",
        detail: `Consolidate deliverables and review expansion pathways across ${cat.shortTitle} or allied Scavex divisions.`,
        focus: caps[3] || bp.opportunities,
      },
    ];

    return `
    <div class="div-interactive-panel sub-interactive-widget reveal">
      <div class="div-int-head">
        <div>
          <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Execution Phase Roadmap</span>
          <h3>Step-by-Step How ${esc(label)} Coordination Works</h3>
        </div>
        <span class="sub-widget-badge">${phases.length} Sequential Phases</span>
      </div>
      <div class="sub-creative-slider">
        ${phases
          .map(
            (p, idx) => `
          <article class="sub-slider-card">
            <span class="sub-panel-kicker">Stage 0${idx + 1}</span>
            <h4>${esc(p.title)}</h4>
            <p>${esc(p.detail)}</p>
            <div class="sub-slider-focus">
              <small>Representative Scope</small>
              <strong>${esc(p.focus)}</strong>
            </div>
            <a href="${enquiryBase}&subject=${encodeURIComponent(p.title)}" class="folio-cta-pill" style="margin-top:12px;">Discuss This Stage →</a>
          </article>`
          )
          .join("")}
      </div>
    </div>`;
  }

  if (bp.interactiveMode === "scenario-matcher") {
    const scenarios = apps.length > 0 ? apps : caps.slice(0, 4);
    return `
    <div class="div-interactive-panel sub-interactive-widget reveal">
      <div class="div-int-head">
        <div>
          <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Industry Scenario Guide</span>
          <h3>How ${esc(label)} Applies Across Industry Contexts</h3>
        </div>
        <span class="sub-widget-badge">${scenarios.length} Scenarios</span>
      </div>
      <div class="sub-creative-slider">
        ${scenarios
          .map(
            (sc, idx) => `
          <article class="sub-slider-card">
            <span class="sub-panel-kicker">Context 0${idx + 1}</span>
            <h4>${esc(sc)}</h4>
            <p>${esc(sub.whatScavexOffers)}</p>
            <p class="sub-slider-note"><strong>Business Value:</strong> ${esc(bp.whyMatters)}</p>
            <div class="sub-slider-focus">
              <small>Paired Capability</small>
              <strong>${esc(caps[idx % Math.max(caps.length, 1)] || sub.title)}</strong>
            </div>
            <a href="${enquiryBase}&subject=${encodeURIComponent(sc)}" class="folio-cta-pill" style="margin-top:12px;">Enquire for ${esc(sc)} →</a>
          </article>`
          )
          .join("")}
      </div>
    </div>`;
  }

  if (bp.interactiveMode === "readiness-checklist") {
    const checklistItems = caps.slice(0, 6);
    return `
    <div class="div-interactive-panel sub-checklist-panel reveal" data-checklist-group data-base-href="${enquiryBase}">
      <div class="div-int-head">
        <div>
          <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Included Scope Workstreams</span>
          <h3>Review Available Workstreams Under ${esc(label)}</h3>
        </div>
        <span class="sub-widget-badge" data-checklist-count>0 of ${checklistItems.length} selected</span>
      </div>
      <p class="sub-checklist-lead">All ${checklistItems.length} core workstreams are listed below. Optionally tap any items you wish to include before clicking Enquire.</p>
      <div class="sub-checklist-grid">
        ${checklistItems
          .map(
            (item, idx) => `
          <button type="button" class="sub-check-item" data-checklist-toggle aria-pressed="false" data-item-label="${esc(item)}">
            <span class="sub-check-box" aria-hidden="true"></span>
            <span class="sub-check-text">
              <small>Workstream 0${idx + 1}</small>
              <strong>${esc(item)}</strong>
            </span>
          </button>`
          )
          .join("")}
      </div>
      <div class="sub-checklist-footer">
        <p data-checklist-summary>Ready to discuss any combination of these workstreams with our team.</p>
        <a href="${enquiryBase}" class="btn btn-primary btn-sm" data-checklist-cta>${esc(bp.ctaLabel)} →</a>
      </div>
    </div>`;
  }

  /* Default: Always-Visible Workstream Deep-Dive Cards Slider */
  const tabCaps = caps.slice(0, 6);
  return `
  <div class="div-interactive-panel sub-interactive-widget reveal">
    <div class="div-int-head">
      <div>
        <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Workstream Deep-Dive</span>
        <h3>Complete Scope Breakdown Under ${esc(label)}</h3>
      </div>
      <span class="sub-widget-badge">${tabCaps.length} Capabilities</span>
    </div>
    <div class="sub-creative-slider">
      ${tabCaps
        .map(
          (cap, idx) => `
        <article class="sub-slider-card">
          <span class="sub-panel-kicker">Capability 0${idx + 1}</span>
          <h4>${esc(cap)}</h4>
          <p>${esc(bp.approach)}</p>
          <p class="sub-slider-note"><strong>Application:</strong> ${esc(apps[idx % Math.max(apps.length, 1)] || bp.opportunities)}</p>
          <div class="sub-slider-focus">
            <small>Designed For</small>
            <strong>${esc(bp.targetAudience)}</strong>
          </div>
          <a href="${enquiryBase}&subject=${encodeURIComponent(cap)}" class="folio-cta-pill" style="margin-top:12px;">Request Brief →</a>
        </article>`
        )
        .join("")}
    </div>
  </div>`;
}

/* Individual Section Renderers invoked dynamically via bp.sectionOrder */
function renderStorySection({ cat, sub, bp, helpers }) {
  const gfxStyle = getSubGfxStyle(cat.slug);
  return `
  <section class="section">
    <div class="container">
      ${helpers.renderArchHead({ title: `Understanding ${subLabel(sub)}`, icon: cat.icon })}
      <div class="sub-story-grid is-gfx-${gfxStyle}">
        <article class="sub-story-card is-gfx-${gfxStyle} reveal">
          <span class="sub-story-wm" aria-hidden="true">01</span>
          <span class="sub-story-tag">01 · Industry Context</span>
          <h3>What This Area Means</h3>
          <p>${esc(sub.whatItMeans)}</p>
        </article>
        <article class="sub-story-card is-gfx-${gfxStyle} reveal">
          <span class="sub-story-wm" aria-hidden="true">02</span>
          <span class="sub-story-tag">02 · Scavex Scope</span>
          <h3>What Scavex Offers</h3>
          <p>${esc(sub.whatScavexOffers)}</p>
        </article>
        <article class="sub-story-card is-gfx-${gfxStyle} reveal">
          <span class="sub-story-wm" aria-hidden="true">03</span>
          <span class="sub-story-tag">03 · Business Relevance</span>
          <h3>Why It Matters</h3>
          <p>${esc(bp.whyMatters)}</p>
        </article>
      </div>
      <div class="sub-promo-callout is-gfx-${gfxStyle} reveal">
        <div>
          <span class="sub-story-tag">Key Perspective</span>
          <p class="sub-promo-quote">${esc(bp.promotionalMessage)}</p>
        </div>
        <div class="sub-promo-q">
          <span>Decision Question</span>
          <p>${esc(bp.visitorQuestion)}</p>
        </div>
      </div>
    </div>
  </section>`;
}

function renderInteractiveSection({ cat, sub, bp, helpers }) {
  return `
  <section class="section section-surface">
    <div class="container">
      ${helpers.renderBracketHead({
        title: `Interactive ${subLabel(sub)} Explorer`,
        href: `/contact.html?category=${encodeURIComponent(cat.slug)}&subcategory=${encodeURIComponent(sub.slug)}`,
        icon: cat.icon,
      })}
      ${renderSubInteractiveModule(cat, sub, bp)}
    </div>
  </section>`;
}

function renderCapabilitiesSection({ cat, sub, bp, helpers }) {
  const caps = sub.capabilities || [];
  return `
  <section class="section">
    <div class="container">
      ${helpers.renderArchHead({ title: `Capabilities & Delivery Scope`, icon: cat.icon })}
      <div class="sub-caps-split">
        <div class="sub-caps-ledger reveal">
          ${caps
            .map(
              (cap, idx) => `
            <div class="sub-cap-row">
              <span class="sub-cap-idx">${String(idx + 1).padStart(2, "0")}</span>
              <div>
                <strong>${esc(cap)}</strong>
                <p>Structured coordination, planning, or commercial facilitation under ${esc(cat.shortTitle)} guidelines.</p>
              </div>
            </div>`
            )
            .join("")}
        </div>
        <aside class="sub-caps-approach reveal">
          <span class="eyebrow-pill"><span class="eyebrow-dot"></span>How Scavex Approaches This</span>
          <h3>${esc(bp.visualConcept)}</h3>
          <p>${esc(bp.approach)}</p>
          <div class="sub-caps-meta">
            <div><span>Target Audience</span><strong>${esc(bp.targetAudience)}</strong></div>
            <div><span>Related Applications</span><strong>${caps.length} Activities · ${sub.applications.length} Sectors</strong></div>
          </div>
        </aside>
      </div>
    </div>
  </section>`;
}

function renderApplicationsSection({ cat, sub, bp, helpers }) {
  const apps = sub.applications || [];
  return `
  <section class="section section-slate">
    <div class="container">
      ${helpers.renderBracketHead({
        title: `Commercial Applications & Opportunities`,
        href: `/index.html#what-we-offer`,
        icon: cat.icon,
      })}
      <div class="sub-apps-grid">
        <div class="sub-apps-panel reveal">
          <h3>Where ${esc(subLabel(sub))} Applies</h3>
          <ul class="sub-apps-list">
            ${apps.map((app) => `<li>${esc(app)}</li>`).join("")}
          </ul>
        </div>
        <div class="sub-apps-opp reveal">
          <span class="sub-story-tag">Opportunity Pathways</span>
          <h3>Business Opportunities</h3>
          <p>${esc(bp.opportunities)}</p>
          <div class="sub-apps-who">
            <span>Designed For</span>
            <strong>${esc(bp.targetAudience)}</strong>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function renderApproachSection({ cat, sub, bp, helpers }) {
  const gfxStyle = getSubGfxStyle(cat.slug);
  const stages = [
    { num: "01", title: "Requirement Clarity", desc: `Define scope, regulatory context, and priorities around ${subLabel(sub).toLowerCase()}.`, ratio: 25 },
    { num: "02", title: "Structured Strategy", desc: bp.approach, ratio: 50 },
    { num: "03", title: "Coordinated Execution", desc: `Align specialists, documentation, vendors, or market partners with transparent milestones.`, ratio: 75 },
    { num: "04", title: "Sustainable Value", desc: bp.opportunities, ratio: 100 },
  ];

  return `
  <section class="section section-surface">
    <div class="container">
      ${helpers.renderCenterHead({ title: `How Work Progresses`, icon: cat.icon })}
      <div class="sub-approach-grid is-gfx-${gfxStyle} reveal">
        ${stages
          .map(
            (st) => `
          <article class="sub-stage-card is-gfx-${gfxStyle}">
            <div class="sub-stage-top">
              <span class="sub-stage-num">${st.num}</span>
              <span class="sub-stage-track" aria-hidden="true"><i style="width:${st.ratio}%"></i></span>
            </div>
            <h4>${esc(st.title)}</h4>
            <p>${esc(st.desc)}</p>
          </article>`
          )
          .join("")}
      </div>
    </div>
  </section>`;
}

function renderVisualInsightSection({ cat, sub }) {
  return `
  <section class="section section-slate">
    <div class="container">
      ${renderCategoryVisualModule(cat, sub)}
    </div>
  </section>`;
}

function renderGallerySection({ cat, sub, theme, helpers }) {
  const layoutKey = theme?.artDirection?.layoutKey || "";
  const variantMap = {
    "cinema-storyboard": "filmstrip",
    "industrial-catalog": "grid4",
    "infrastructure-architecture": "grid4",
    "agriculture-landscape": "grid4",
    "maritime-blueprint": "spread",
    "astrology-sanctuary": "spread",
    "social-foundation": "spread",
  };
  const variant = variantMap[layoutKey] || "mosaic";

  const others = cat.subcategories.filter((s) => s.slug !== sub.slug);
  const cross = (helpers.allCategories || [])
    .filter((c) => c.slug !== cat.slug)
    .map((c) => ({
      src: c.image,
      alt: c.imageAlt,
      title: c.title,
      tag: `Division ${c.number}`,
      href: `/businesses/${c.slug}.html`,
    }));

  const items = [
    {
      src: sub.image,
      alt: sub.imageAlt,
      title: sub.title,
      tag: `Active Focus · ${cat.shortTitle}`,
      href: `/businesses/${sub.slug}.html`,
    },
    ...others.map((o) => ({
      src: o.image,
      alt: o.imageAlt,
      title: o.title,
      tag: `${cat.shortTitle} Category`,
      href: `/businesses/${o.slug}.html`,
    })),
    {
      src: cat.image,
      alt: cat.imageAlt,
      title: `${cat.title} Hub`,
      tag: `Division ${cat.number}`,
      href: `/businesses/${cat.slug}.html`,
    },
    ...cross,
  ].slice(0, 4);

  return renderRichVisualGallery({
    heading: `${subLabel(sub)} — Visual Context & Allied Divisions`,
    subtitle: `Multi-perspective photography showing related business tracks across ${cat.shortTitle} and the wider Scavex group.`,
    items,
    variant,
  });
}

function renderFaqSection({ cat, sub, bp, helpers }) {
  const faqs = [
    {
      q: bp.visitorQuestion,
      a: `${sub.whatScavexOffers} ${bp.approach}`,
    },
    {
      q: `Who is ${subLabel(sub)} tailored for within Scavex?`,
      a: `This workstream is structured for ${bp.targetAudience}. Practical applications typically cover ${sub.applications.join(", ")}.`,
    },
    {
      q: `What operational opportunities does ${subLabel(sub)} unlock?`,
      a: `${bp.opportunities} ${bp.whyMatters}`,
    },
    {
      q: `What compliance and boundary standards apply?`,
      a: sub.disclaimer || cat.disclaimer || "All consulting, coordination, and trading activities operate strictly within applicable Indian laws, professional registrations, and commercial documentation.",
    },
  ];

  return `
  <section class="section section-surface">
    <div class="container">
      ${helpers.renderCenterHead({ title: `Key Questions About ${subLabel(sub)}`, icon: cat.icon })}
      <div class="faq-stack reveal">
        ${faqs
          .map(
            (f) => `
          <details class="faq-item" open>
            <summary class="faq-question">
              <span>${esc(f.q)}</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </summary>
            <div class="faq-answer">${esc(f.a)}</div>
          </details>`
          )
          .join("")}
      </div>
    </div>
  </section>`;
}

export function composeSubcategoryPage({ cat, sub, subIdx, theme, helpers }) {
  const bp = CATEGORY_BLUEPRINTS_39[sub.slug];
  if (!bp) {
    throw new Error(`Missing CATEGORY_BLUEPRINTS_39 entry for subcategory slug "${sub.slug}"`);
  }

  const vars = theme.themeVars || {
    accent: "#027a15",
    accentSoft: "#eaf8ed",
    accentBorder: "#bbe2c3",
    accentTint: "#f7fcf8",
    badgeText: "#015a10",
  };

  const siblings = cat.subcategories.filter((s) => s.slug !== sub.slug);
  const partnerSibling = siblings[0] || sub;
  const prevSub = subIdx > 0 ? cat.subcategories[subIdx - 1] : null;
  const nextSub = subIdx < cat.subcategories.length - 1 ? cat.subcategories[subIdx + 1] : null;

  const crossDivisions = (helpers.allCategories || [])
    .filter((c) => c.slug !== cat.slug)
    .slice(subIdx % 6, (subIdx % 6) + 3);

  const showSpotlight =
    helpers.renderSpecialSpotlight &&
    ["vedic-astrology", "josiyar-in-platform", "scavex-uplift-india-foundation", "ship-design", "ship-construction-supervision"].includes(sub.slug);
  const rawSpotlight = showSpotlight ? helpers.renderSpecialSpotlight(theme) : "";
  const spotlight = rawSpotlight ? `<section class="section-tight"><div class="container">${rawSpotlight}</div></section>` : "";
  const activeDisclaimer = sub.disclaimer || cat.disclaimer;
  const enquiryHref = `/contact.html?category=${encodeURIComponent(cat.slug)}&subcategory=${encodeURIComponent(sub.slug)}`;

  const scrollSections = [
    {
      id: "sec-overview",
      num: "01",
      shortLabel: "Overview",
      title: `Service Overview — ${subLabel(sub)}`,
      html: renderStorySection({ cat, sub, bp, theme, helpers }) + spotlight,
    },
    {
      id: "sec-capabilities",
      num: "02",
      shortLabel: "Capabilities",
      title: `Full Capabilities & Delivery Workstreams`,
      html: renderCapabilitiesSection({ cat, sub, bp, theme, helpers }) + renderInteractiveSection({ cat, sub, bp, theme, helpers }),
    },
    {
      id: "sec-visuals",
      num: "03",
      shortLabel: "Visuals & Process",
      title: `Industry Visuals & Execution Progression`,
      html: renderVisualInsightSection({ cat, sub }) + renderApproachSection({ cat, sub, bp, theme, helpers }),
    },
    {
      id: "sec-applications",
      num: "04",
      shortLabel: "Applications",
      title: `Commercial Applications & Industry Showcase`,
      html: renderApplicationsSection({ cat, sub, bp, theme, helpers }) + renderGallerySection({ cat, sub, theme, helpers }),
    },
    {
      id: "sec-faq",
      num: "05",
      shortLabel: "FAQs & Related",
      title: `Frequently Asked Questions, Related Services & Consultation`,
      html: `
        ${renderFaqSection({ cat, sub, bp, theme, helpers })}
        <section class="section">
          <div class="container">
            <div class="cta-banner reveal">
              <span class="eyebrow-pill" style="background:#fff;">Division ${esc(cat.number)} · ${esc(subLabel(sub))}</span>
              <h2 class="cta-title" style="margin-top:14px;">Discuss ${esc(sub.title)} With Our Team</h2>
              <p class="cta-copy">${esc(bp.promotionalMessage)}</p>
              <div style="margin-top:26px;display:flex;flex-wrap:wrap;justify-content:center;gap:14px;">
                <a href="${enquiryHref}" class="btn btn-primary">${esc(bp.ctaLabel)} →</a>
                <a href="/businesses/${esc(cat.slug)}.html" class="btn btn-secondary">All ${esc(cat.shortTitle)} Subcategories</a>
              </div>
            </div>
          </div>
        </section>
        ${
          siblings.length > 0
            ? `<section class="section section-surface">
                <div class="container">
                  ${helpers.renderBracketHead({
                    title: `More Within ${cat.shortTitle}`,
                    href: `/businesses/${esc(cat.slug)}.html`,
                    icon: cat.icon,
                  })}
                  <div class="categories-grid" style="grid-template-columns:repeat(auto-fill,minmax(265px,1fr));">
                    ${siblings
                      .map(
                        (rel) => `
                      <article class="service-card reveal">
                        <a href="/businesses/${esc(rel.slug)}.html" class="service-card-banner">
                          <img src="${esc(rel.image)}" alt="${esc(rel.imageAlt)}" loading="lazy" />
                        </a>
                        <div class="service-card-body">
                          <span class="card-meta">${esc(cat.shortTitle)}</span>
                          <h3 class="card-title"><a href="/businesses/${esc(rel.slug)}.html">${esc(rel.title)}</a></h3>
                          <p class="card-desc">${esc(rel.summary)}</p>
                          <div class="service-card-footer">
                            <a href="/businesses/${esc(rel.slug)}.html" class="card-link-cta">View Full Details <span aria-hidden="true">→</span></a>
                          </div>
                        </div>
                      </article>`
                      )
                      .join("")}
                  </div>
                </div>
              </section>`
            : ""
        }
        ${
          crossDivisions.length > 0
            ? `<section class="section">
                <div class="container">
                  ${helpers.renderBracketHead({ title: `Related Scavex Divisions`, href: `/index.html#what-we-offer`, icon: "briefcase" })}
                  <div class="synergy-grid reveal">
                    ${crossDivisions
                      .map(
                        (c) => `
                      <a href="/businesses/${esc(c.slug)}.html" class="synergy-card">
                        <span style="font-size:0.72rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:var(--scavex-green-dark);">Division ${esc(c.number)}</span>
                        <h4 style="margin-top:6px;font-family:var(--font-display);font-size:1.02rem;font-weight:700;color:var(--ink-primary);">${esc(c.title)}</h4>
                        <p style="margin-top:6px;font-size:0.86rem;color:var(--ink-muted);line-height:1.5;">${esc(c.summary)}</p>
                        <span style="display:inline-flex;margin-top:12px;font-size:0.8rem;font-weight:700;color:var(--scavex-green-accessible);">View Subcategories →</span>
                      </a>`
                      )
                      .join("")}
                  </div>
                </div>
              </section>`
            : ""
        }`,
    },
  ];

  const sectionsHtml = scrollSections
    .map(
      (sec) => `
      <div id="${sec.id}" class="sub-scroll-chapter" data-scroll-sec="${sec.id}">
        <div class="container">
          <div class="book-page-headbar">
            <span class="book-folio-stamp">SECTION ${sec.num} OF 05 · ${esc(cat.shortTitle.toUpperCase())}</span>
            <span class="book-folio-chapter">${esc(sec.title)}</span>
          </div>
        </div>
        <div class="book-page-body">
          ${sec.html}
        </div>
      </div>`
    )
    .join("");

  return `
  <div class="div-themed-scope ${esc(bp.motionStyle)} graphic-${esc(bp.graphicElement)}"
       style="--div-accent:${esc(vars.accent)};--div-soft:${esc(vars.accentSoft)};--div-accent-soft:${esc(vars.accentSoft)};--div-border:${esc(vars.accentBorder)};--div-accent-border:${esc(vars.accentBorder)};--div-tint:${esc(vars.accentTint)};--div-accent-tint:${esc(vars.accentTint)};--div-badge:${esc(vars.badgeText)};">

    ${renderHeroByArchetype({ cat, sub, sibling: partnerSibling, bp, theme })}

    <nav class="div-jump-bar book-reader-nav" aria-label="${esc(subLabel(sub))} sections">
      <div class="container div-jump-inner">
        <div class="div-jump-links" role="navigation" aria-label="Jump to sections">
          ${scrollSections
            .map(
              (sec, idx) => `
            <a href="#${sec.id}" class="div-jump-pill ${idx === 0 ? "is-active" : ""}" data-scroll-spy="${sec.id}">
              ${sec.num}. ${esc(sec.shortLabel)}
            </a>`
            )
            .join("")}
        </div>
        <a href="${enquiryHref}" class="div-jump-pill is-cta">Enquire →</a>
      </div>
    </nav>

    <div id="book-compendium-root" class="book-compendium">
      ${sectionsHtml}
    </div>

    <section class="section-tight" style="padding-top:16px;padding-bottom:34px;">
      <div class="container">
        <nav class="sub-prev-next-bar reveal" aria-label="Subcategory sequence navigation">
          ${prevSub
            ? `<a href="/businesses/${esc(prevSub.slug)}.html" class="sub-nav-card"><span class="sub-nav-dir">← Previous Subcategory</span><strong>${esc(subLabel(prevSub))}</strong></a>`
            : `<a href="/businesses/${esc(cat.slug)}.html" class="sub-nav-card"><span class="sub-nav-dir">← Parent Division</span><strong>${esc(cat.shortTitle)} Subcategories</strong></a>`}
          <a href="/businesses/${esc(cat.slug)}.html" class="sub-nav-center">
            <span>Chapter ${esc(cat.number)} · Page ${subIdx + 1} of ${cat.subcategories.length}</span>
            <strong>${esc(cat.title)}</strong>
          </a>
          ${nextSub
            ? `<a href="/businesses/${esc(nextSub.slug)}.html" class="sub-nav-card" style="text-align:right;"><span class="sub-nav-dir">Next Subcategory →</span><strong>${esc(subLabel(nextSub))}</strong></a>`
            : `<a href="${enquiryHref}" class="sub-nav-card" style="text-align:right;"><span class="sub-nav-dir">Next Step →</span><strong>Request Consultation</strong></a>`}
        </nav>

        ${activeDisclaimer ? `
        <div class="disclaimer-box" style="margin-top:24px;">
          <strong>Regulatory & Scope Notice:</strong> ${esc(activeDisclaimer)}
        </div>` : ""}
      </div>
    </section>

  </div>`;
}
