function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function resolveFolioFamily(layoutKey) {
  if (layoutKey === "maritime-blueprint" || layoutKey === "infrastructure-architecture" || layoutKey === "technology-architecture") {
    return "blueprint";
  }
  if (layoutKey === "industrial-catalog" || layoutKey === "agriculture-landscape" || layoutKey === "environment-circular") {
    return "catalog";
  }
  if (layoutKey === "cinema-storyboard" || layoutKey === "sports-vitality" || layoutKey === "astrology-sanctuary" || layoutKey === "social-foundation") {
    return "editorial-folio";
  }
  return "dossier";
}

function renderFocusTags(sub) {
  const tags = (sub.capabilities || []).slice(0, 3);
  if (tags.length === 0) return "";
  return `<div class="folio-focus-tags">${tags.map((t) => `<span class="folio-focus-tag">${esc(t)}</span>`).join("")}</div>`;
}

function renderSubcategoryFolioPlates(cat, layoutKey) {
  const family = resolveFolioFamily(layoutKey);

  if (family === "catalog") {
    return `
    <div class="folio-catalog-stack is-subcat-primary">
      ${cat.subcategories
        .map(
          (sub, idx) => `
        <a href="/businesses/${esc(sub.slug)}.html" class="folio-catalog-plate reveal">
          <div class="folio-catalog-media">
            <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" loading="${idx < 2 ? "eager" : "lazy"}">
            <span class="folio-plate-tag">${esc(cat.number)}.${idx + 1}</span>
          </div>
          <div class="folio-catalog-body">
            <span class="subcat-seq-badge">Service Area ${String(idx + 1).padStart(2, "0")} of ${String(cat.subcategories.length).padStart(2, "0")}</span>
            <h3>${esc(sub.title)}</h3>
            <p>${esc(sub.summary)}</p>
            ${renderFocusTags(sub)}
            <div class="folio-plate-foot">
              <span>${sub.capabilities.length} Capabilities</span>
              <span class="folio-cta-pill">View Full Details <span aria-hidden="true">→</span></span>
            </div>
          </div>
        </a>`
        )
        .join("")}
    </div>`;
  }

  if (family === "blueprint") {
    return `
    <div class="folio-blueprint-grid is-subcat-primary">
      ${cat.subcategories
        .map(
          (sub, idx) => `
        <a href="/businesses/${esc(sub.slug)}.html" class="folio-blueprint-plate reveal">
          <div class="folio-bp-topbar">
            <span>DIVISION ${esc(cat.number)}.${idx + 1}</span>
            <span>${sub.capabilities.length} CAPABILITIES</span>
          </div>
          <div class="folio-bp-media">
            <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" loading="${idx < 3 ? "eager" : "lazy"}">
          </div>
          <div class="folio-bp-body">
            <h3>${esc(sub.title)}</h3>
            <p>${esc(sub.summary)}</p>
            ${renderFocusTags(sub)}
            <div class="folio-plate-foot">
              <span>Technical &amp; Execution Scope</span>
              <span class="folio-cta-pill">View Full Details <span aria-hidden="true">→</span></span>
            </div>
          </div>
        </a>`
        )
        .join("")}
    </div>`;
  }

  if (family === "dossier") {
    return `
    <div class="folio-dossier-list is-subcat-primary">
      ${cat.subcategories
        .map(
          (sub, idx) => `
        <a href="/businesses/${esc(sub.slug)}.html" class="folio-dossier-row reveal">
          <div class="folio-dossier-index">${esc(cat.number)}.${idx + 1}</div>
          <div class="folio-dossier-thumb">
            <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" loading="${idx < 3 ? "eager" : "lazy"}">
          </div>
          <div class="folio-dossier-info">
            <span class="subcat-seq-badge">Subcategory ${String(idx + 1).padStart(2, "0")} · ${sub.capabilities.length} Capabilities</span>
            <h3>${esc(sub.title)}</h3>
            <p>${esc(sub.summary)}</p>
            ${renderFocusTags(sub)}
          </div>
          <div class="folio-dossier-cta">
            <span class="btn btn-primary btn-sm">View Full Details →</span>
          </div>
        </a>`
        )
        .join("")}
    </div>`;
  }

  /* Editorial Folio (Cinema, Sports, Astrology, Social) */
  return `
  <div class="folio-editorial-grid is-subcat-primary">
    ${cat.subcategories
      .map(
        (sub, idx) => `
      <a href="/businesses/${esc(sub.slug)}.html" class="folio-editorial-plate reveal">
        <div class="folio-ed-media">
          <img src="${esc(sub.image)}" alt="${esc(sub.imageAlt)}" loading="${idx < 3 ? "eager" : "lazy"}">
          <span class="folio-plate-tag">${esc(cat.number)}.${idx + 1}</span>
        </div>
        <div class="folio-ed-body">
          <span class="subcat-seq-badge">${cat.subcategories.length} Practice Areas · #${String(idx + 1).padStart(2, "0")}</span>
          <h3>${esc(sub.title)}</h3>
          <p>${esc(sub.summary)}</p>
          ${renderFocusTags(sub)}
          <div class="folio-plate-foot">
            <span>${sub.capabilities.length} Workstreams</span>
            <span class="folio-cta-pill">View Full Details <span aria-hidden="true">→</span></span>
          </div>
        </div>
      </a>`
      )
      .join("")}
  </div>`;
}

export function composeCategoryPage({ cat, theme, totalCaps, helpers }) {
  const { renderArchHead, renderCategoryHero, renderSpecialSpotlight, allCategories = [] } = helpers;
  const layoutKey = theme.artDirection.layoutKey;
  const motionCls = theme.artDirection.motionClass || "";

  const currentIdx = allCategories.findIndex((c) => c.slug === cat.slug);
  const prevCat = currentIdx > 0 ? allCategories[currentIdx - 1] : null;
  const nextCat = currentIdx >= 0 && currentIdx < allCategories.length - 1 ? allCategories[currentIdx + 1] : null;

  const subFirstNavBar = `
    <nav class="div-jump-bar" aria-label="${esc(cat.shortTitle)} navigation">
      <div class="container div-jump-inner">
        <a href="/index.html#what-we-offer" class="div-jump-back">← All Main Services</a>
        <div class="div-jump-links">
          <span class="div-jump-pill is-active">Division ${esc(cat.number)} · ${cat.subcategories.length} Subcategories</span>
          ${nextCat ? `<a href="/businesses/${esc(nextCat.slug)}.html" class="div-jump-pill">Next: ${esc(nextCat.shortTitle)} →</a>` : ""}
        </div>
        <a href="/contact.html?category=${encodeURIComponent(cat.slug)}" class="div-jump-pill is-cta">Enquire →</a>
      </div>
    </nav>`;

  const spotlightNote = renderSpecialSpotlight ? renderSpecialSpotlight(theme) : "";

  const subcategoriesFolioSection = `
    <section id="division-subcategories" class="section section-surface ${esc(theme.artDirection.patternClass)}">
      <div class="container">
        ${renderArchHead({ title: `${cat.shortTitle} — Subcategories`, icon: cat.icon })}
        <p class="section-lead-clean reveal" style="margin-top:-18px;margin-bottom:26px;">Choose any service area below to inspect complete scope details, capabilities, commercial applications, and consultation options.</p>

        ${renderSubcategoryFolioPlates(cat, layoutKey)}

        ${spotlightNote ? `<div style="margin-top:30px;">${spotlightNote}</div>` : ""}

        ${
          cat.disclaimer
            ? `<div class="disclaimer-box" style="margin-top:26px;">
                <strong>Scope &amp; Compliance Notice:</strong> ${esc(cat.disclaimer)}
              </div>`
            : ""
        }

        <nav class="book-chapter-turner reveal" aria-label="Division sequence navigation">
          ${
            prevCat
              ? `<a href="/businesses/${esc(prevCat.slug)}.html" class="book-turn-card">
                  <span>← Previous Division</span>
                  <strong>${esc(prevCat.number)} · ${esc(prevCat.shortTitle)}</strong>
                </a>`
              : `<a href="/index.html#what-we-offer" class="book-turn-card">
                  <span>← Directory</span>
                  <strong>All 12 Main Categories</strong>
                </a>`
          }
          <a href="/index.html#what-we-offer" class="book-turn-center">
            <span>Main Directory</span>
            <strong>12 Divisions</strong>
          </a>
          ${
            nextCat
              ? `<a href="/businesses/${esc(nextCat.slug)}.html" class="book-turn-card is-next">
                  <span>Next Division →</span>
                  <strong>${esc(nextCat.number)} · ${esc(nextCat.shortTitle)}</strong>
                </a>`
              : `<a href="/contact.html?category=${encodeURIComponent(cat.slug)}" class="book-turn-card is-next">
                  <span>Connect With Us →</span>
                  <strong>Business Consultation</strong>
                </a>`
          }
        </nav>
      </div>
    </section>`;

  return `
  <div class="div-themed-scope ${motionCls}" data-div-theme="${esc(cat.slug)}" style="--div-accent:${theme.themeVars.accent};--div-soft:${theme.themeVars.accentSoft};--div-accent-soft:${theme.themeVars.accentSoft};--div-border:${theme.themeVars.accentBorder};--div-accent-border:${theme.themeVars.accentBorder};--div-tint:${theme.themeVars.accentTint};--div-accent-tint:${theme.themeVars.accentTint};--div-badge:${theme.themeVars.badgeText};">
    ${renderCategoryHero(cat, theme, totalCaps)}
    ${subFirstNavBar}
    ${subcategoriesFolioSection}
  </div>`;
}
