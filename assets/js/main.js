/* ==========================================================================
   Scavex Ventures India Private Limited — Peak GUI Interactions & Explorer UX
   ========================================================================== */
(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const relUrl = (p) => {
    const clean = "/" + String(p || "").replace(/^\/+/, "");
    if (!clean.includes("?") && (clean.startsWith("/assets/images/") || clean === "/assets/js/catalog-data.js")) {
      return clean + "?v=20261228b";
    }
    return clean;
  };

  /* 01. Logo Intro Splash */
  const introEl = document.getElementById("scavex-logo-intro");
  const introSkipBtn = document.getElementById("scavex-intro-skip");
  const INTRO_KEY = "scavex_intro_seen_v2";

  if (introEl) {
    let alreadySeen = false;
    try {
      alreadySeen = Boolean(window.sessionStorage.getItem(INTRO_KEY));
    } catch {
      alreadySeen = false;
    }

    const dismissIntro = () => {
      try {
        window.sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        // ignore
      }
      introEl.classList.add("is-leaving");
      window.setTimeout(() => {
        introEl.hidden = true;
      }, 520);
    };

    if (!alreadySeen && !reducedMotion) {
      introEl.hidden = false;
      const autoTimer = window.setTimeout(dismissIntro, 2400);
      if (introSkipBtn) {
        introSkipBtn.addEventListener("click", () => {
          window.clearTimeout(autoTimer);
          dismissIntro();
        });
      }
      document.addEventListener("keydown", function onIntroEsc(e) {
        if (e.key === "Escape" && !introEl.hidden) {
          window.clearTimeout(autoTimer);
          dismissIntro();
          document.removeEventListener("keydown", onIntroEsc);
        }
      });
    }
  }

  /* 02. Desktop Expandable Mega-Menu */
  const megaTrigger = document.getElementById("mega-menu-trigger");
  const megaPanel = document.getElementById("mega-menu-panel");
  const headerContainer = document.getElementById("header-nav-shell");
  let hoverCloseTimer = null;

  function setMegaOpen(open) {
    if (!megaTrigger || !megaPanel) return;
    megaTrigger.setAttribute("aria-expanded", String(open));
    megaPanel.hidden = !open;
  }

  if (megaTrigger && megaPanel && headerContainer) {
    megaTrigger.addEventListener("click", () => {
      const isOpen = megaTrigger.getAttribute("aria-expanded") === "true";
      setMegaOpen(!isOpen);
    });

    if (window.matchMedia("(hover: hover)").matches) {
      const openHover = () => {
        if (hoverCloseTimer) {
          window.clearTimeout(hoverCloseTimer);
          hoverCloseTimer = null;
        }
        setMegaOpen(true);
      };
      const closeHover = () => {
        hoverCloseTimer = window.setTimeout(() => setMegaOpen(false), 180);
      };
      megaTrigger.addEventListener("pointerenter", openHover);
      megaTrigger.addEventListener("pointerleave", closeHover);
      megaPanel.addEventListener("pointerenter", openHover);
      megaPanel.addEventListener("pointerleave", closeHover);
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !megaPanel.hidden) {
        setMegaOpen(false);
        megaTrigger.focus();
      }
    });

    document.addEventListener("mousedown", (e) => {
      if (!megaPanel.hidden && !headerContainer.contains(e.target)) {
        setMegaOpen(false);
      }
    });

    const megaSearchInput = document.getElementById("mega-menu-search");
    const megaFilterChips = megaPanel.querySelectorAll("[data-mega-filter]");
    const megaCards = megaPanel.querySelectorAll(".mega-cat-card[data-mega-group]");
    const megaEmpty = document.getElementById("mega-menu-empty");
    let megaActiveGroup = "all";
    let megaQuery = "";

    const applyMegaFilter = () => {
      let shown = 0;
      megaCards.forEach((card) => {
        const grp = card.getAttribute("data-mega-group") || "";
        const kw = card.getAttribute("data-mega-keywords") || card.textContent || "";
        const match = (megaActiveGroup === "all" || grp === megaActiveGroup) && (!megaQuery || kw.toLowerCase().includes(megaQuery));
        card.hidden = !match;
        if (match) shown += 1;
      });
      if (megaEmpty) megaEmpty.hidden = shown > 0;
    };

    megaFilterChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        megaActiveGroup = chip.getAttribute("data-mega-filter") || "all";
        megaFilterChips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
        applyMegaFilter();
      });
    });

    if (megaSearchInput) {
      megaSearchInput.addEventListener("input", () => {
        megaQuery = megaSearchInput.value.trim().toLowerCase();
        applyMegaFilter();
      });
    }
  }

  /* 03. Mobile Drawer & Filter */
  const mobileOpenBtn = document.getElementById("mobile-menu-open");
  const mobileCloseBtn = document.getElementById("mobile-menu-close");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");
  const mobileFilterInput = document.getElementById("mobile-cat-filter");
  const mobileCatCount = document.getElementById("mobile-cat-count");
  const mobileCatEmpty = document.getElementById("mobile-cat-empty");

  if (mobileOpenBtn && mobileDrawer) {
    mobileOpenBtn.addEventListener("click", () => {
      mobileOpenBtn.setAttribute("aria-expanded", "true");
      if (typeof mobileDrawer.showModal === "function") mobileDrawer.showModal();
      else mobileDrawer.setAttribute("open", "");
    });

    const closeDrawer = () => {
      mobileOpenBtn.setAttribute("aria-expanded", "false");
      if (typeof mobileDrawer.close === "function" && mobileDrawer.open) mobileDrawer.close();
      else mobileDrawer.removeAttribute("open");
    };

    if (mobileCloseBtn) mobileCloseBtn.addEventListener("click", closeDrawer);
    mobileDrawer.addEventListener("click", (e) => {
      if (e.target === mobileDrawer) closeDrawer();
    });
    mobileDrawer.addEventListener("close", () => mobileOpenBtn.setAttribute("aria-expanded", "false"));

    if (mobileFilterInput) {
      const mobileRows = mobileDrawer.querySelectorAll(".mobile-div-row");
      mobileFilterInput.addEventListener("input", () => {
        const q = mobileFilterInput.value.trim().toLowerCase();
        let shown = 0;
        mobileRows.forEach((row) => {
          const hay = (row.getAttribute("data-mobile-keywords") || row.textContent || "").toLowerCase();
          const match = !q || hay.includes(q);
          row.hidden = !match;
          if (match) shown += 1;
        });
        if (mobileCatCount) mobileCatCount.textContent = `${shown} of ${mobileRows.length}`;
        if (mobileCatEmpty) mobileCatEmpty.hidden = shown > 0;
      });
    }
  }

  /* 04. Scroll Reveal + Pointer Spotlight Hover */
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length > 0 && !reducedMotion && "IntersectionObserver" in window) {
    revealEls.forEach((el, idx) => {
      el.style.setProperty("--stagger", String(idx % 4));
      const rect = el.getBoundingClientRect();
      el.setAttribute("data-reveal", rect.top > window.innerHeight * 0.96 ? "pending" : "shown");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "shown");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "240px 0px" }
    );

    const revealPendingInView = () => {
      revealEls.forEach((el) => {
        if (el.getAttribute("data-reveal") === "pending") {
          const r = el.getBoundingClientRect();
          if (r.top <= window.innerHeight + 240) {
            el.setAttribute("data-reveal", "shown");
            observer.unobserve(el);
          }
        }
      });
    };

    window.addEventListener("scroll", revealPendingInView, { passive: true });
    window.addEventListener("resize", revealPendingInView, { passive: true });
    window.addEventListener("load", revealPendingInView, { once: true });
    window.addEventListener("hashchange", revealPendingInView);
    window.setTimeout(revealPendingInView, 350);
    revealEls.forEach((el) => {
      if (el.getAttribute("data-reveal") === "pending") observer.observe(el);
    });
  } else if (revealEls.length > 0) {
    revealEls.forEach((el) => el.setAttribute("data-reveal", "shown"));
  }

  if (!reducedMotion && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".service-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  /* 05. User-Friendly Category Filter, Deep Matches & Guided 3-Step Service Selector */
  const categoryGrid = document.getElementById("main-categories-grid");
  const filterChips = document.querySelectorAll("[data-cat-group-filter]");
  const catSearchInput = document.getElementById("cat-quick-search");
  const catEmptyMsg = document.getElementById("cat-filter-empty");
  const catCountStatus = document.getElementById("cat-count-status");
  const catResetBtn = document.getElementById("cat-filter-reset");
  const catEmptyResetBtn = document.getElementById("cat-empty-reset-btn");
  const catDeepMatches = document.getElementById("cat-deep-matches");

  function escapeCatHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  if (categoryGrid) {
    let activeGroup = "all";
    let searchTerm = "";

    const renderDeepServiceMatches = async (needle) => {
      if (!catDeepMatches) return;
      if (!needle || needle.length < 2) {
        catDeepMatches.hidden = true;
        catDeepMatches.innerHTML = "";
        return;
      }
      await ensureCatalogScript();
      const idxList = Array.isArray(window.SCAVEX_SEARCH_INDEX) ? window.SCAVEX_SEARCH_INDEX : [];
      const matches = idxList
        .filter((it) => (it.kind === "Subcategory" || it.kind === "Service") && `${it.title} ${it.badge} ${it.keywords}`.toLowerCase().includes(needle))
        .slice(0, 8);

      if (matches.length === 0) {
        catDeepMatches.hidden = true;
        catDeepMatches.innerHTML = "";
        return;
      }

      catDeepMatches.hidden = false;
      catDeepMatches.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Direct Matching Subcategories &amp; Services (${matches.length}${matches.length === 8 ? "+" : ""})</span>
          <span style="font-size:0.76rem;color:var(--ink-muted);">Click any card to jump directly</span>
        </div>
        <div class="cat-deep-grid">
          ${matches
            .map(
              (m) => `
            <a href="${escapeCatHtml(m.href)}" class="deep-match-card">
              <span class="deep-match-meta">${escapeCatHtml(m.kind)} · ${escapeCatHtml(m.badge)}</span>
              <strong>${escapeCatHtml(m.title)}</strong>
              <small>Open ${escapeCatHtml(m.kind)} Page →</small>
            </a>`
            )
            .join("")}
        </div>`;
    };

    const applyCategoryFilters = () => {
      const cards = categoryGrid.querySelectorAll("[data-cat-group]");
      let visibleCount = 0;

      cards.forEach((card) => {
        const group = card.getAttribute("data-cat-group") || "";
        const hay = (card.getAttribute("data-cat-keywords") || card.textContent || "").toLowerCase();
        const show = (activeGroup === "all" || group === activeGroup) && (!searchTerm || hay.includes(searchTerm));
        card.hidden = !show;
        if (show) {
          card.setAttribute("data-reveal", "shown");
          visibleCount += 1;
        }
      });

      if (catEmptyMsg) catEmptyMsg.hidden = visibleCount > 0;
      if (catCountStatus) catCountStatus.textContent = `${visibleCount} of ${cards.length}`;
      if (catResetBtn) catResetBtn.hidden = activeGroup === "all" && !searchTerm;
      renderDeepServiceMatches(searchTerm);
    };

    const resetCategoryFilters = () => {
      activeGroup = "all";
      searchTerm = "";
      if (catSearchInput) catSearchInput.value = "";
      filterChips.forEach((c) => c.setAttribute("aria-pressed", String(c.getAttribute("data-cat-group-filter") === "all")));
      applyCategoryFilters();
    };

    filterChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        activeGroup = chip.getAttribute("data-cat-group-filter") || "all";
        filterChips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
        applyCategoryFilters();
      });
    });

    if (catSearchInput) {
      catSearchInput.addEventListener("input", () => {
        searchTerm = catSearchInput.value.trim().toLowerCase();
        applyCategoryFilters();
      });

      const initialQ = new URLSearchParams(window.location.search).get("q");
      if (initialQ && initialQ.trim()) {
        catSearchInput.value = initialQ.trim();
        searchTerm = initialQ.trim().toLowerCase();
        applyCategoryFilters();
      }
    }

    if (catResetBtn) catResetBtn.addEventListener("click", resetCategoryFilters);
    if (catEmptyResetBtn) catEmptyResetBtn.addEventListener("click", resetCategoryFilters);

    categoryGrid.querySelectorAll("[data-mobile-sub-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("aria-controls");
        const drawer = targetId ? document.getElementById(targetId) : null;
        if (!drawer) return;
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        drawer.hidden = expanded;
      });
    });
  }

  /* 06. Interactive Process Stage ("Turning Opportunities Into Meaningful Outcomes") */
  const processRoot = document.getElementById("process-stage-root");
  if (processRoot) {
    const STAGES = [
      {
        step: "01",
        title: "Understand",
        kicker: "Stage 01 · Discovery & Compliance Mapping",
        summary: "We begin by deeply understanding client objectives, industry realities, commercial constraints, and statutory compliance boundaries before proposing any roadmap.",
        deliverables: [
          "Client requirement & operational audit",
          "Sector & market landscape assessment",
          "Regulatory & licensing boundary review",
          "Clear commercial scope definition",
        ],
        outcome: "Shared clarity across stakeholders before capital or execution begins.",
        pct: "25%",
      },
      {
        step: "02",
        title: "Strategise",
        kicker: "Stage 02 · Architecture & Roadmap Design",
        summary: "Our leadership and domain specialists design an actionable strategy—whether a corporate restructuring plan, ship construction supervision framework, or go-to-market campaign.",
        deliverables: [
          "Technical, commercial, or creative blueprint",
          "Budget, timeline & milestone structuring",
          "Vendor, OEM & partner selection criteria",
          "Risk mitigation & governance checklist",
        ],
        outcome: "An executable, sector-specific plan tailored to practical outcomes.",
        pct: "50%",
      },
      {
        step: "03",
        title: "Coordinate",
        kicker: "Stage 03 · Cross-Sector Mobilisation",
        summary: "Scavex bridges specialist consultants, international OEMs, classification societies, creative production crews, or manufacturing partners under unified project coordination.",
        deliverables: [
          "Multi-vendor & technical team alignment",
          "Documentation & approval dossier readiness",
          "Supply chain, production & yard liaison",
          "Scheduled progress & quality reviews",
        ],
        outcome: "Smooth multi-party execution without fragmented communication.",
        pct: "75%",
      },
      {
        step: "04",
        title: "Execute",
        kicker: "Stage 04 · Delivery & Sustainable Growth",
        summary: "We see deliverables through completion—supporting commissioning, product launches, ongoing business development, and long-term operational expansion.",
        deliverables: [
          "Milestone sign-off & quality verification",
          "Commercial launch & market activation",
          "Operational optimisation & support",
          "Long-term cross-division growth avenues",
        ],
        outcome: "Measurable business outcomes built for lasting enterprise resilience.",
        pct: "100%",
      },
    ];

    const stepBtns = processRoot.querySelectorAll("[data-process-step]");
    const stepKicker = document.getElementById("proc-kicker");
    const stepTitle = document.getElementById("proc-title");
    const stepSummary = document.getElementById("proc-summary");
    const stepDelivs = document.getElementById("proc-deliverables");
    const stepOutcome = document.getElementById("proc-outcome");
    const stepProgress = document.getElementById("proc-progress-fill");
    const stepWatermark = document.getElementById("proc-watermark");
    const prevBtn = document.getElementById("proc-prev-btn");
    const nextBtn = document.getElementById("proc-next-btn");

    let currentIdx = 0;

    function escapeHtml(s) {
      return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    function renderStage(idx) {
      currentIdx = (idx + STAGES.length) % STAGES.length;
      const st = STAGES[currentIdx];

      stepBtns.forEach((b, i) => {
        b.setAttribute("aria-selected", String(i === currentIdx));
      });

      if (stepKicker) stepKicker.textContent = st.kicker;
      if (stepTitle) stepTitle.textContent = `${st.step} — ${st.title}`;
      if (stepSummary) stepSummary.textContent = st.summary;
      if (stepOutcome) stepOutcome.textContent = st.outcome;
      if (stepProgress) stepProgress.style.width = st.pct;
      if (stepWatermark) stepWatermark.textContent = st.step;
      if (stepDelivs) {
        stepDelivs.innerHTML = st.deliverables
          .map(
            (d) =>
              `<div class="process-deliv-item"><span class="activity-dot" aria-hidden="true"></span><span>${escapeHtml(d)}</span></div>`
          )
          .join("");
      }
    }

    stepBtns.forEach((btn, i) => {
      btn.addEventListener("click", () => renderStage(i));
    });
    if (prevBtn) prevBtn.addEventListener("click", () => renderStage(currentIdx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => renderStage(currentIdx + 1));

    renderStage(0);
  }

  /* 07. BRAND-NEW BUSINESS ECOSYSTEM EXPLORER UX (Mobile + Desktop) */
  const explorerRoot = document.getElementById("industry-explorer-root");
  function initExplorer(categories) {
    if (!explorerRoot || !Array.isArray(categories)) return;
    const searchInput = document.getElementById("explorer-search-input");
    const clearBtn = document.getElementById("explorer-search-clear");
    const countLabel = document.getElementById("explorer-count-label");
    const tabContainer = document.getElementById("explorer-tabs");
    const detailContainer = document.getElementById("explorer-detail");
    const searchResultsContainer = document.getElementById("explorer-search-results");
    const browseLayout = document.getElementById("explorer-browse-layout");
    const mobStepper = document.getElementById("explorer-mobile-stepper");
    const mobSelect = document.getElementById("exp-mobile-select");

    let activeIndex = 0;

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function renderActiveCategory(scrollIntoViewOnMobile = false) {
      const cat = categories[activeIndex] || categories[0];
      if (!cat || !detailContainer || !tabContainer) return;

      if (mobSelect && Number(mobSelect.value) !== activeIndex) mobSelect.value = String(activeIndex);

      tabContainer.querySelectorAll("[data-cat-slug]").forEach((btn, idx) => {
        const isActive = idx === activeIndex;
        btn.setAttribute("aria-pressed", String(isActive));
        if (isActive && scrollIntoViewOnMobile && window.innerWidth < 960) {
          btn.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", inline: "center", block: "nearest" });
        }
      });

      const allCapabilities = cat.subcategories.flatMap((s) => s.capabilities);
      const isDesktop = window.innerWidth >= 960;

      const subTiles = cat.subcategories
        .map(
          (sub, idx) => `
          <a href="${relUrl(`businesses/${encodeURIComponent(sub.slug)}.html`)}" class="exp-sub-tile">
            <div class="exp-sub-thumb">
              <img src="${escapeHtml(relUrl(sub.image))}" alt="${escapeHtml(sub.imageAlt)}" loading="lazy">
            </div>
            <div class="exp-sub-body">
              <h4 class="exp-sub-title">${idx + 1}. ${escapeHtml(sub.title)}</h4>
              <p class="exp-sub-desc">${escapeHtml(sub.summary)}</p>
              <div class="exp-sub-meta">
                <span>${sub.capabilities.length} Core Capabilities</span>
                <span>Full Details →</span>
              </div>
            </div>
          </a>`
        )
        .join("");

      const capPills = allCapabilities
        .map(
          (cap) => `
          <span class="exp-act-pill">
            <span class="eyebrow-dot" aria-hidden="true"></span>
            <span>${escapeHtml(cap)}</span>
          </span>`
        )
        .join("");

      detailContainer.innerHTML = `
        <div class="exp-hero-banner">
          <img class="exp-hero-banner-img" src="${escapeHtml(relUrl(cat.image))}" alt="${escapeHtml(cat.imageAlt)}">
          <div class="exp-hero-scrim" aria-hidden="true"></div>
          <div class="exp-hero-overlay-card">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
              <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Area ${escapeHtml(cat.number)} · ${cat.subcategories.length} Services</span>
              <span style="font-size:0.74rem;font-weight:700;color:var(--ink-muted);">${allCapabilities.length} Total Services</span>
            </div>
            <h3 style="margin-top:10px;font-family:var(--font-display);font-size:clamp(1.25rem,2.3vw,1.65rem);font-weight:800;color:var(--ink-primary);line-height:1.18;">
              ${escapeHtml(cat.title)}
            </h3>
            <div class="exp-plain-english-box">
              <strong style="color:var(--scavex-green-accessible);">What We Offer Here:</strong> ${escapeHtml(cat.intro)}
            </div>
            <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:10px;">
              <a href="${relUrl(`businesses/${encodeURIComponent(cat.slug)}.html`)}" class="btn btn-primary btn-sm">Explore ${escapeHtml(cat.shortTitle)} →</a>
              <a href="${relUrl(`contact.html?category=${encodeURIComponent(cat.slug)}`)}" class="btn btn-secondary btn-sm">Enquire Now</a>
            </div>
          </div>
        </div>

        <div class="exp-console-body">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
            <h4 style="font-size:0.74rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:var(--ink-primary);">
              Subcategories in ${escapeHtml(cat.shortTitle)} (${cat.subcategories.length})
            </h4>
          </div>

          <div class="exp-sub-grid">
            ${subTiles}
          </div>
        </div>`;
    }

    function renderSearch(q) {
      if (!searchResultsContainer || !browseLayout) return;
      const needle = q.trim().toLowerCase();
      if (clearBtn) clearBtn.hidden = needle.length === 0;

      if (!needle) {
        searchResultsContainer.hidden = true;
        browseLayout.hidden = false;
        if (mobStepper) mobStepper.style.display = "";
        const totalSubs = categories.reduce((sum, c) => sum + c.subcategories.length, 0);
        if (countLabel) countLabel.textContent = `${categories.length} Divisions · ${totalSubs} Services`;
        renderActiveCategory();
        return;
      }

      browseLayout.hidden = true;
      if (mobStepper) mobStepper.style.display = "none";
      searchResultsContainer.hidden = false;

      const catMatches = [];
      const matches = [];
      categories.forEach((cat) => {
        const divHay = `${cat.title} ${cat.shortTitle} ${cat.summary} ${cat.intro}`.toLowerCase();
        if (divHay.includes(needle)) catMatches.push(cat);
        cat.subcategories.forEach((sub) => {
          const hay = [cat.title, sub.title, sub.summary, sub.whatItMeans, ...sub.capabilities]
            .join(" ")
            .toLowerCase();
          if (hay.includes(needle)) matches.push({ cat, sub });
        });
      });

      const totalFound = catMatches.length + matches.length;
      if (countLabel) countLabel.textContent = `${totalFound} matching result${totalFound === 1 ? "" : "s"}`;

      if (totalFound === 0) {
        searchResultsContainer.innerHTML = `
          <div class="info-panel" style="text-align:center;padding:36px 24px;">
            <p style="font-size:1.05rem;font-weight:700;color:var(--ink-primary);">No business divisions or services matched "${escapeHtml(q)}"</p>
            <p style="margin-top:8px;font-size:0.88rem;color:var(--ink-body);">Try terms like ship design, consulting, film, Vastu, textiles, AI, cattle feed, waste, or yoga.</p>
            <button type="button" id="explorer-empty-reset" class="btn btn-primary btn-sm" style="margin-top:16px;">Back to All 12 Divisions</button>
          </div>`;
        document.getElementById("explorer-empty-reset")?.addEventListener("click", () => {
          if (searchInput) searchInput.value = "";
          renderSearch("");
        });
        return;
      }

      const divCardsHtml = catMatches.length
        ? `<div class="exp-search-group-head"><h3>Business Divisions</h3><span>${catMatches.length} Division${catMatches.length === 1 ? "" : "s"}</span></div>
           <div class="exp-sub-grid" style="margin-bottom:18px;">
             ${catMatches
               .map(
                 (cat) => `
               <a href="${relUrl(`businesses/${encodeURIComponent(cat.slug)}.html`)}" class="exp-sub-tile">
                 <div class="exp-sub-thumb">
                   <img src="${escapeHtml(relUrl(cat.image))}" alt="${escapeHtml(cat.imageAlt)}" loading="lazy" decoding="async">
                 </div>
                 <div class="exp-sub-body">
                   <span style="font-size:0.68rem;font-weight:800;color:var(--scavex-green-accessible);text-transform:uppercase;">Division ${escapeHtml(cat.number)} · Overview</span>
                   <h4 class="exp-sub-title" style="margin-top:2px;">${escapeHtml(cat.title)}</h4>
                   <p class="exp-sub-desc">${escapeHtml(cat.summary)}</p>
                   <div class="exp-sub-meta">
                     <span>${cat.subcategories.length} Services</span>
                     <span>Explore Division →</span>
                   </div>
                 </div>
               </a>`
               )
               .join("")}
           </div>`
        : "";

      const subCardsHtml = matches.length
        ? `<div class="exp-search-group-head"><h3>Specialized Services</h3><span>${matches.length} Service${matches.length === 1 ? "" : "s"}</span></div>
           <div class="exp-sub-grid">
             ${matches
               .map(
                 ({ cat, sub }) => `
               <a href="${relUrl(`businesses/${encodeURIComponent(sub.slug)}.html`)}" class="exp-sub-tile">
                 <div class="exp-sub-thumb">
                   <img src="${escapeHtml(relUrl(sub.image))}" alt="${escapeHtml(sub.imageAlt)}" loading="lazy" decoding="async">
                 </div>
                 <div class="exp-sub-body">
                   <span style="font-size:0.68rem;font-weight:800;color:var(--scavex-gold-deep);text-transform:uppercase;">${escapeHtml(cat.number)} · ${escapeHtml(cat.shortTitle)}</span>
                   <h4 class="exp-sub-title" style="margin-top:2px;">${escapeHtml(sub.title)}</h4>
                   <p class="exp-sub-desc">${escapeHtml(sub.summary)}</p>
                   <div class="exp-sub-meta">
                     <span>${sub.capabilities.length} Capabilities</span>
                     <span>View Service →</span>
                   </div>
                 </div>
               </a>`
               )
               .join("")}
           </div>`
        : "";

      searchResultsContainer.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <p style="font-weight:800;color:var(--ink-primary);">Search Results for "${escapeHtml(q)}" (${totalFound})</p>
          <button type="button" id="explorer-search-back" class="btn btn-mint btn-sm">← Back to What We Offer</button>
        </div>
        ${divCardsHtml}
        ${subCardsHtml}`;

      document.getElementById("explorer-search-back")?.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        renderSearch("");
      });
    }

    if (tabContainer) {
      tabContainer.querySelectorAll("[data-cat-slug]").forEach((btn, idx) => {
        btn.addEventListener("click", () => {
          activeIndex = idx;
          renderActiveCategory(true);
        });
      });
    }

    if (mobSelect) {
      mobSelect.addEventListener("change", () => {
        const val = Number(mobSelect.value);
        if (!Number.isNaN(val)) {
          activeIndex = val;
          renderActiveCategory(true);
        }
      });
    }

    if (searchInput) searchInput.addEventListener("input", () => renderSearch(searchInput.value));
    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        renderSearch("");
        searchInput.focus();
      });
    }

    renderActiveCategory(false);
  }

  /* 07. Page-by-Page Digital Book Reader (Level 3 Full-Detail Subcategory Pages) */

  /* --------------------------------------------------------------
     Interactive Division & Category Tablists ([data-interactive-tabs])
     -------------------------------------------------------------- */
  document.querySelectorAll("[data-interactive-tabs]").forEach((root) => {
    const tabs = Array.from(root.querySelectorAll('[role="tab"][data-tab-idx]'));
    const panels = Array.from(root.querySelectorAll('[role="tabpanel"][data-panel-idx]'));
    if (!tabs.length || !panels.length) return;

    const activateTab = (idx, focusTab = false) => {
      const targetIdx = String(idx);
      tabs.forEach((tab) => {
        const isMatch = tab.getAttribute("data-tab-idx") === targetIdx;
        tab.setAttribute("aria-selected", isMatch ? "true" : "false");
        tab.setAttribute("tabindex", isMatch ? "0" : "-1");
        if (isMatch && focusTab) tab.focus();
      });
      panels.forEach((panel) => {
        const isMatch = panel.getAttribute("data-panel-idx") === targetIdx;
        if (isMatch) {
          panel.removeAttribute("hidden");
        } else {
          panel.setAttribute("hidden", "");
        }
      });
    };

    tabs.forEach((tab, pos) => {
      tab.setAttribute("tabindex", pos === 0 ? "0" : "-1");
      tab.addEventListener("click", () => {
        activateTab(tab.getAttribute("data-tab-idx"));
      });
      tab.addEventListener("keydown", (ev) => {
        let nextPos = null;
        if (ev.key === "ArrowRight" || ev.key === "ArrowDown") {
          nextPos = (pos + 1) % tabs.length;
        } else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") {
          nextPos = (pos - 1 + tabs.length) % tabs.length;
        } else if (ev.key === "Home") {
          nextPos = 0;
        } else if (ev.key === "End") {
          nextPos = tabs.length - 1;
        }
        if (nextPos !== null) {
          ev.preventDefault();
          activateTab(tabs[nextPos].getAttribute("data-tab-idx"), true);
        }
      });
    });
  });

  /* --------------------------------------------------------------
     Interactive Scope Readiness Checklist ([data-checklist-group])
     -------------------------------------------------------------- */
  document.querySelectorAll("[data-checklist-group]").forEach((group) => {
    const toggles = Array.from(group.querySelectorAll("[data-checklist-toggle]"));
    const countEl = group.querySelector("[data-checklist-count]");
    const summaryEl = group.querySelector("[data-checklist-summary]");
    const ctaEl = group.querySelector("[data-checklist-cta]");
    const baseHref = group.getAttribute("data-base-href") || "/contact.html";
    if (!toggles.length) return;

    const refresh = () => {
      const selected = toggles
        .filter((btn) => btn.getAttribute("aria-pressed") === "true")
        .map((btn) => btn.getAttribute("data-item-label") || "")
        .filter(Boolean);

      if (countEl) {
        countEl.textContent = `${selected.length} of ${toggles.length} selected`;
      }
      if (summaryEl) {
        summaryEl.textContent =
          selected.length > 0
            ? `Prepared enquiry scope: ${selected.join(" · ")}`
            : "Select one or more items above to prepare a tailored enquiry note.";
      }
      if (ctaEl) {
        ctaEl.setAttribute(
          "href",
          selected.length > 0
            ? `${baseHref}&subject=${encodeURIComponent(selected.slice(0, 3).join(", "))}`
            : baseHref
        );
      }
    };

    toggles.forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("aria-pressed") !== "true";
        btn.setAttribute("aria-pressed", next ? "true" : "false");
        btn.classList.toggle("is-checked", next);
        refresh();
      });
    });
  });

  /* --------------------------------------------------------------
     09. Universal Mobile & Desktop UX Enhancements (All 60 Pages)
     - Horizontal Swipe Indicators, Dot Pagination & Arrow Controls
     - Auto-Center Active Interactive Tabs
     - On-Page Quick Jump Bar for Long Division/Category Pages
     - FAQ Expand/Collapse All Control
     - Quick Service Search Modal (Ctrl+K) + Mobile Dock + Top ↑
     -------------------------------------------------------------- */
  const escHtml = (s) =>
    String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  /* Auto-center active tab button inside horizontal scrollable tab strips */
  document.addEventListener("click", (e) => {
    const tabBtn = e.target.closest(
      '.div-int-tab, .viz-mini-tab, .viz-zone-btn, .viz-flow-node, [role="tab"]'
    );
    if (!tabBtn) return;
    const strip = tabBtn.parentElement;
    if (strip && strip.scrollWidth > strip.clientWidth + 8) {
      tabBtn.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  });

  /* Universal Horizontal Swipe Guides + Dots + Scroll Arrows */
  const carouselSelectors = [
    ".why-advantage-grid",
    ".rich-photo-grid",
    ".industry-gallery-strip",
    ".sub-story-grid",
    ".sub-apps-grid",
    ".sub-approach-grid",
    ".founder-dual-pillars",
    ".div-gfx-pillars",
    ".div-who-matrix",
    ".synergy-grid",
    ".founder-timeline-grid",
    ".blueprint-grid",
    ".storyboard-track",
    ".editorial-ledger",
    ".alt-bands-stack",
    ".div-themed-scope .categories-grid",
    ".div-showcase-strip",
    ".sub-creative-slider",
    ".viz-visible-slider",
  ];
  const tabStripSelectors = [
    ".exp-tabs-rail",
    ".div-int-tabs",
    ".viz-mini-tabs",
    ".viz-zone-tabs",
    ".viz-flow-rail",
  ];

  function attachSwipeBar(track, isCarousel) {
    if (!track || track.dataset.uxSwipeReady === "1") return;
    track.dataset.uxSwipeReady = "1";

    const bar = document.createElement("div");
    bar.className = "ux-swipe-bar";
    bar.hidden = true;

    const hintWrap = document.createElement("div");
    hintWrap.className = "ux-swipe-hint";
    hintWrap.innerHTML = `<span class="ux-swipe-label">${
      isCarousel ? "Swipe cards" : "Swipe options"
    }</span><span class="ux-swipe-arrow" aria-hidden="true">→</span><span class="ux-swipe-count"></span>`;

    const dotsWrap = document.createElement("div");
    dotsWrap.className = "ux-swipe-dots";

    const btnsWrap = document.createElement("div");
    btnsWrap.className = "ux-swipe-btns";
    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "ux-scroll-btn";
    prevBtn.setAttribute("aria-label", "Scroll left");
    prevBtn.textContent = "‹";

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "ux-scroll-btn";
    nextBtn.setAttribute("aria-label", "Scroll right");
    nextBtn.textContent = "›";

    btnsWrap.append(prevBtn, nextBtn);
    bar.append(hintWrap);
    if (isCarousel) bar.append(dotsWrap);
    bar.append(btnsWrap);
    track.insertAdjacentElement("afterend", bar);

    const countEl = hintWrap.querySelector(".ux-swipe-count");
    let dotButtons = [];

    const buildDots = () => {
      if (!isCarousel) return;
      const items = Array.from(track.children).filter(
        (el) => el.offsetParent !== null
      );
      if (dotButtons.length === items.length) return;
      dotsWrap.innerHTML = "";
      dotButtons = items.map((item, idx) => {
        const d = document.createElement("button");
        d.type = "button";
        d.className = "ux-swipe-dot";
        d.setAttribute("aria-label", `Go to item ${idx + 1}`);
        d.addEventListener("click", () => {
          bar.classList.add("is-interacted");
          const targetLeft = track.scrollLeft + item.getBoundingClientRect().left - track.getBoundingClientRect().left;
          track.scrollTo({
            left: Math.max(0, targetLeft),
            behavior: reducedMotion ? "auto" : "smooth",
          });
        });
        dotsWrap.appendChild(d);
        return d;
      });
    };

    const syncBar = () => {
      const overflow = track.scrollWidth - track.clientWidth;
      if (overflow <= 10 || track.offsetParent === null) {
        bar.hidden = true;
        return;
      }
      bar.hidden = false;
      buildDots();

      const maxLeft = Math.max(0, overflow);
      const sl = track.scrollLeft;
      prevBtn.disabled = sl <= 4;
      nextBtn.disabled = sl >= maxLeft - 4;

      if (isCarousel) {
        const items = Array.from(track.children).filter(
          (el) => el.offsetParent !== null
        );
        const trackRect = track.getBoundingClientRect();
        let activeIdx = 0;
        let bestDist = Infinity;
        items.forEach((item, idx) => {
          const dist = Math.abs(item.getBoundingClientRect().left - trackRect.left);
          if (dist < bestDist) {
            bestDist = dist;
            activeIdx = idx;
          }
        });
        if (countEl && items.length > 1) {
          countEl.textContent = `(${activeIdx + 1} / ${items.length})`;
        }
        dotButtons.forEach((d, idx) => {
          d.classList.toggle("is-active", idx === activeIdx);
        });
      }
    };

    prevBtn.addEventListener("click", () => {
      bar.classList.add("is-interacted");
      const step = Math.max(180, Math.round(track.clientWidth * 0.78));
      track.scrollBy({ left: -step, behavior: reducedMotion ? "auto" : "smooth" });
    });

    nextBtn.addEventListener("click", () => {
      bar.classList.add("is-interacted");
      const step = Math.max(180, Math.round(track.clientWidth * 0.78));
      track.scrollBy({ left: step, behavior: reducedMotion ? "auto" : "smooth" });
    });

    track.addEventListener(
      "scroll",
      () => {
        if (track.scrollLeft > 10) bar.classList.add("is-interacted");
        window.requestAnimationFrame(syncBar);
      },
      { passive: true }
    );

    if ("ResizeObserver" in window) {
      new ResizeObserver(() => syncBar()).observe(track);
    }
    window.addEventListener("resize", syncBar, { passive: true });
    window.setTimeout(syncBar, 120);
  }

  const scanAndEnhanceCarousels = () => {
    document.querySelectorAll(carouselSelectors.join(",")).forEach((el) => {
      attachSwipeBar(el, true);
    });
    document.querySelectorAll(tabStripSelectors.join(",")).forEach((el) => {
      attachSwipeBar(el, false);
    });
  };
  scanAndEnhanceCarousels();

  /* FAQ Expand All / Collapse All Helper */
  document.querySelectorAll(".faq-stack").forEach((stack) => {
    const items = Array.from(stack.querySelectorAll("details.faq-item"));
    if (items.length < 3 || stack.dataset.uxFaqReady === "1") return;
    stack.dataset.uxFaqReady = "1";

    const ctrl = document.createElement("div");
    ctrl.className = "ux-faq-controls";
    const initiallyAllOpen = items.every((d) => d.open);
    ctrl.innerHTML = `<span>${items.length} Questions</span><button type="button" class="ux-faq-toggle-all">${initiallyAllOpen ? "Collapse All" : "Expand All"}</button>`;
    stack.insertAdjacentElement("beforebegin", ctrl);

    const toggleAllBtn = ctrl.querySelector(".ux-faq-toggle-all");
    const updateLabel = () => {
      const allOpen = items.every((d) => d.open);
      toggleAllBtn.textContent = allOpen ? "Collapse All" : "Expand All";
    };
    toggleAllBtn.addEventListener("click", () => {
      const openNext = !items.every((d) => d.open);
      items.forEach((d) => {
        d.open = openNext;
      });
      updateLabel();
    });
    items.forEach((d) => d.addEventListener("toggle", updateLabel));
  });

  /* 07B. Smooth Scroll-Spy Navigation for Complete Scrollable Service Detail Pages */
  const spyLinks = Array.from(document.querySelectorAll(".sub-spy-link[href^=\"#\"], a[data-scroll-spy]"));
  if (spyLinks.length > 0) {
    const spySections = spyLinks
      .map((a) => {
        const id = a.getAttribute("data-scroll-spy") || (a.getAttribute("href") || "").replace(/^#/, "");
        return { link: a, id, sec: id ? document.getElementById(id) : null };
      })
      .filter((item) => item.sec);

    spyLinks.forEach((a) => {
      a.addEventListener("click", (ev) => {
        const targetId = a.getAttribute("data-scroll-spy") || (a.getAttribute("href") || "").replace(/^#/, "");
        const targetEl = targetId ? document.getElementById(targetId) : null;
        if (!targetEl) return;
        ev.preventDefault();
        const top = targetEl.getBoundingClientRect().top + window.scrollY - 134;
        window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? "auto" : "smooth" });
        spyLinks.forEach((x) => x.classList.toggle("is-active", x === a));
      });
    });

    const syncScrollSpy = () => {
      const marker = window.scrollY + 185;
      let activeItem = spySections[0];
      for (const item of spySections) {
        if (item.sec.offsetTop <= marker) activeItem = item;
      }
      if (activeItem) {
        spyLinks.forEach((x) => x.classList.toggle("is-active", x === activeItem.link));
      }
    };

    window.addEventListener("scroll", syncScrollSpy, { passive: true });
    syncScrollSpy();
  }

  /* Quick Section Jump Bar on Content-Rich Pages (Homepage, Founder, Initiatives — skip on division/service pages that already render .div-jump-bar) */
  const heroEl = document.querySelector(".sub-hero, .div-hero-shell, .hero-light-modern");
  const hasDivJumpBar = Boolean(document.querySelector(".div-jump-bar"));
  const sectionHeads = Array.from(document.querySelectorAll("section .scavex-pill-title"))
    .filter((h) => h.closest("footer") === null);
  if (heroEl && !hasDivJumpBar && sectionHeads.length >= 4) {
    const tocWrap = document.createElement("nav");
    tocWrap.className = "ux-toc-bar-wrap";
    tocWrap.setAttribute("aria-label", "Quick page sections");

    const jumpLinks = [];
    sectionHeads.slice(0, 8).forEach((heading, idx) => {
      const sec = heading.closest("section");
      if (!sec) return;
      if (!sec.id) sec.id = `page-sec-${idx + 1}`;
      const rawText = heading.textContent.trim();
      const shortText = rawText.length > 28 ? `${rawText.slice(0, 26).trim()}…` : rawText;
      jumpLinks.push({ id: sec.id, label: shortText });
    });

    if (jumpLinks.length >= 4) {
      tocWrap.innerHTML = `
        <div class="container ux-toc-inner">
          <span class="ux-toc-label">Jump To →</span>
          <div class="ux-toc-strip">
            ${jumpLinks
              .map(
                (j, i) =>
                  `<a href="#${escHtml(j.id)}" class="ux-toc-pill${i === 0 ? " is-active" : ""}">${escHtml(j.label)}</a>`
              )
              .join("")}
          </div>
        </div>`;
      heroEl.insertAdjacentElement("afterend", tocWrap);

      const pills = Array.from(tocWrap.querySelectorAll(".ux-toc-pill"));
      pills.forEach((pill) => {
        pill.addEventListener("click", (ev) => {
          const id = pill.getAttribute("href")?.slice(1);
          const target = id ? document.getElementById(id) : null;
          if (!target) return;
          ev.preventDefault();
          const y = target.getBoundingClientRect().top + window.scrollY - 82;
          window.scrollTo({ top: Math.max(0, y), behavior: reducedMotion ? "auto" : "smooth" });
          pills.forEach((p) => p.classList.toggle("is-active", p === pill));
          pill.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", inline: "center", block: "nearest" });
        });
      });
    }
  }

  /* Universal Quick Service Search Modal + Mobile Quick-Action Dock + Desktop Float Bar */
  const svcMatch = window.location.pathname.match(/\/services\/([^/]+)/);
  const corpMatch = window.location.pathname.match(/\/corporate\/([^/]+)/);
  const currentBizSlug = svcMatch ? svcMatch[1] : corpMatch ? `corporate-${corpMatch[1]}` : "";
  const enquireUrl = currentBizSlug
    ? relUrl(`contact?division=${encodeURIComponent(currentBizSlug)}`)
    : relUrl("contact");

  const finderDialog = document.createElement("dialog");
  finderDialog.id = "ux-quick-finder";
  finderDialog.className = "ux-quick-finder";
  finderDialog.setAttribute("aria-label", "Quick search all 26 divisions, 182 services, and corporate pillars");
  finderDialog.innerHTML = `
    <div class="ux-qf-head">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#027a15" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input id="ux-qf-input" class="ux-qf-input" type="search" placeholder="Search 26 divisions, subcategories, services, corporate pillars…" autocomplete="off">
      <button type="button" id="ux-qf-close" class="ux-qf-close">Close</button>
    </div>
    <div class="ux-qf-chips" aria-label="Quick search topics">
      <button type="button" class="ux-qf-chip" data-qf-topic="">Highlights</button>
      <button type="button" class="ux-qf-chip" data-qf-topic="ship design">Ship Design</button>
      <button type="button" class="ux-qf-chip" data-qf-topic="vedic astrology">Astrology</button>
      <button type="button" class="ux-qf-chip" data-qf-topic="lobbying">Public Affairs</button>
      <button type="button" class="ux-qf-chip" data-qf-topic="metals">Metals &amp; Trade</button>
      <button type="button" class="ux-qf-chip" data-qf-topic="blockchain">Web3 &amp; AI</button>
      <button type="button" class="ux-qf-chip" data-qf-topic="corporate">Corporate Pillars</button>
    </div>
    <div id="ux-qf-body" class="ux-qf-body"></div>`;
  document.body.appendChild(finderDialog);

  const qfInput = finderDialog.querySelector("#ux-qf-input");
  const qfBody = finderDialog.querySelector("#ux-qf-body");
  const qfClose = finderDialog.querySelector("#ux-qf-close");
  finderDialog.querySelectorAll("[data-qf-topic]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const topic = btn.getAttribute("data-qf-topic") || "";
      if (qfInput) {
        qfInput.value = topic;
        renderFinderResults(topic);
        qfInput.focus();
      }
    });
  });

  let catalogItemsCache = null;
  function ensureCatalogScript() {
    if (Array.isArray(window.SCAVEX_SEARCH_INDEX)) return Promise.resolve();
    return new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = relUrl("assets/js/catalog-data.js");
      s.onload = () => resolve();
      s.onerror = () => resolve();
      document.head.appendChild(s);
    });
  }

  async function loadQuickCatalog() {
    if (catalogItemsCache) return catalogItemsCache;
    await ensureCatalogScript();

    const items = [
      { group: "Core Pages", type: "Home", title: "Home — Scavex Ventures India Pvt Ltd", desc: "26 customer business divisions connecting consulting, maritime, cinema, industry, and wellness.", img: relUrl("assets/images/scavex-emblem.jpg"), href: "/", keys: "home group overview 26 divisions" },
      { group: "Core Pages", type: "Services Directory", title: "All Services — 26 Divisions & 313 Services", desc: "Dedicated services directory page listing all 26 commercial divisions & 313 services.", img: relUrl("assets/images/divisions/consulting.jpg"), href: "/services", keys: "services all divisions directory 313 categories" },
      { group: "Core Pages", type: "Governance", title: "Corporate Information & Governance (Pillars 27–37)", desc: "Institutional charters, JVs, treasury, M&A, IP, compliance & global branches.", img: relUrl("assets/images/about-corporate.jpg"), href: "/corporate", keys: "corporate governance 27 37 branches compliance" },
      { group: "Core Pages", type: "Leadership", title: "P. SenthilBalaji — Founder & CEO", desc: "Founder & CEO of Scavex Ventures India Private Limited (Udumalpet, TN · RoC Coimbatore).", img: relUrl("assets/images/p-senthilbalaji-founder-ceo-scavex-ventures-india.jpg"), href: "/founder", keys: "p senthilbalaji senthilbalaji p senthil balaji founder ceo scavex udumalpet roc coimbatore" },
      { group: "Core Pages", type: "Company", title: "About Scavex Ventures", desc: "Corporate background, governance philosophy, mission & vision.", img: relUrl("assets/images/about-corporate.jpg"), href: "/about", keys: "about company profile mission vision" },
      { group: "Core Pages", type: "Contact", title: "Contact Desk & Direct Channels", desc: "Direct office phone and official emails in Udumalpet, Tamil Nadu (+91 93630 65266).", img: relUrl("assets/images/hero/infrastructure.jpg"), href: "/contact", keys: "contact phone email udumalpet" },
    ];

    if (Array.isArray(window.SCAVEX_SEARCH_INDEX)) {
      const groupMap = {
        Division: "26 Main Divisions",
        Subcategory: "Subcategories",
        Service: "Individual Services",
        Corporate: "Corporate Governance (27–37)",
        Mandate: "Corporate Governance (27–37)",
      };
      window.SCAVEX_SEARCH_INDEX.forEach((entry) => {
        items.push({
          group: groupMap[entry.kind] || "Other",
          type: entry.badge,
          title: entry.title,
          desc: entry.subtitle,
          img: relUrl(entry.image),
          href: relUrl(entry.href),
          keys: entry.keywords || "",
        });
      });
    }
    catalogItemsCache = items;
    return items;
  }

  /* 10. Toast Feedback, Smart Back Buttons, Share Link, Print, Recently Viewed & Contact Form */
  let toastEl = null;
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "ux-toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("is-shown");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove("is-shown"), 2400);
  }

  function handleSmartBack(fallbackHref) {
    let sameOriginReferrer = false;
    if (document.referrer) {
      try {
        sameOriginReferrer = new URL(document.referrer).origin === window.location.origin;
      } catch {
        sameOriginReferrer = false;
      }
    }
    if (sameOriginReferrer && window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = fallbackHref || "/";
    }
  }

  document.querySelectorAll("[data-smart-back]").forEach((btn) => {
    btn.addEventListener("click", () => {
      handleSmartBack(btn.getAttribute("data-fallback-href") || "/");
    });
  });

  document.querySelectorAll("[data-copy-link]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const url = window.location.href;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(url);
        } else {
          const tmp = document.createElement("input");
          tmp.value = url;
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand("copy");
          tmp.remove();
        }
        btn.classList.add("is-copied");
        showToast("Page link copied to clipboard");
        window.setTimeout(() => btn.classList.remove("is-copied"), 1600);
      } catch {
        showToast("Copy link from your browser address bar");
      }
    });
  });

  /* Track Recently Viewed Service & Corporate Pages */
  const RECENT_KEY = "scavex_recent_services_v1";
  const curPath = window.location.pathname.replace(/\/+$/, "") || "/";
  if (curPath.startsWith("/services/") || curPath.startsWith("/corporate/")) {
    try {
      const pageTitle = document.querySelector("main h1")?.textContent?.trim() || document.title.split("|")[0].trim();
      const prev = JSON.parse(window.sessionStorage.getItem(RECENT_KEY) || "[]");
      const next = [{ href: curPath, title: pageTitle }, ...prev.filter((x) => x.href !== curPath)].slice(0, 5);
      window.sessionStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }

  /* Interactive Contact Page Guided Service Selector & Form */
  const contactForm = document.getElementById("scavex-contact-form");
  if (contactForm) {
    const scopeRadios = contactForm.querySelectorAll('input[name="enquiryScope"]');
    const servicePickers = document.getElementById("contact-service-pickers");
    const corpPickers = document.getElementById("contact-corporate-pickers");
    const divSel = document.getElementById("contact-division");
    const subSel = document.getElementById("contact-subcategory");
    const itemSel = document.getElementById("contact-service-item");
    const corpPillarSel = document.getElementById("contact-corp-pillar");
    const corpMandateSel = document.getElementById("contact-corp-mandate");
    const selBanner = document.getElementById("contact-selected-banner");
    const selSummary = document.getElementById("contact-selected-summary");
    const selLink = document.getElementById("contact-selected-link");
    const nameInput = document.getElementById("contact-name");
    const phoneInput = document.getElementById("contact-phone");
    const emailInput = document.getElementById("contact-email");
    const subjectInput = document.getElementById("contact-subject");
    const msgInput = document.getElementById("contact-message");
    const websiteInput = document.getElementById("contact-website");
    const submitBtn = document.getElementById("contact-submit-btn");
    const statusCard = document.getElementById("contact-form-status");

    let subjectManuallyEdited = false;
    if (subjectInput) {
      subjectInput.addEventListener("input", () => {
        subjectManuallyEdited = subjectInput.value.trim().length > 0;
      });
    }

    const getScope = () => contactForm.querySelector('input[name="enquiryScope"]:checked')?.value || "service";

    const setFieldError = (input, errId, msg) => {
      const errEl = document.getElementById(errId);
      if (msg) {
        if (input) input.setAttribute("aria-invalid", "true");
        if (errEl) {
          errEl.textContent = msg;
          errEl.hidden = false;
        }
      } else {
        if (input) input.removeAttribute("aria-invalid");
        if (errEl) {
          errEl.textContent = "";
          errEl.hidden = true;
        }
      }
    };

    ensureCatalogScript().then(() => {
      const tree = window.SCAVEX_CATALOG_TREE;
      if (!tree) return;

      const updateSelectedBanner = () => {
        const scope = getScope();
        if (!selBanner || !selSummary || !selLink) return;

        if (scope === "general") {
          selBanner.hidden = false;
          selSummary.textContent = "General Corporate Desk — Scavex Ventures India Pvt Ltd";
          selLink.setAttribute("href", "/about");
          if (subjectInput && !subjectManuallyEdited) subjectInput.value = "General Corporate Enquiry";
          return;
        }

        if (scope === "corporate") {
          const pillar = tree.corporate.find((c) => c.slug === corpPillarSel?.value);
          if (!pillar) {
            selBanner.hidden = true;
            return;
          }
          const mandate = pillar.items.find((it) => it.slug === corpMandateSel?.value);
          selBanner.hidden = false;
          selSummary.textContent = mandate
            ? `Pillar ${pillar.number} · ${pillar.shortTitle} → ${mandate.title}`
            : `Pillar ${pillar.number} · ${pillar.title}`;
          selLink.setAttribute("href", mandate ? mandate.url : pillar.url);
          if (subjectInput && !subjectManuallyEdited) {
            subjectInput.value = mandate ? `Corporate Enquiry: ${mandate.title}` : `Corporate Enquiry: ${pillar.shortTitle}`;
          }
          return;
        }

        const div = tree.divisions.find((d) => d.slug === divSel?.value);
        if (!div) {
          selBanner.hidden = true;
          return;
        }
        const sub = div.subcategories.find((s) => s.slug === subSel?.value);
        const item = sub?.items.find((it) => it.slug === itemSel?.value || it.title === itemSel?.value);
        const parts = [`Division ${div.number} · ${div.shortTitle}`];
        if (sub) parts.push(sub.title);
        if (item) parts.push(item.title);
        selBanner.hidden = false;
        selSummary.textContent = parts.join(" → ");
        selLink.setAttribute("href", item ? item.url : sub ? sub.url : div.url);
        if (subjectInput && !subjectManuallyEdited) {
          subjectInput.value = item
            ? `Service Enquiry: ${item.title}`
            : sub
            ? `Service Enquiry: ${sub.title}`
            : `Division Enquiry: ${div.shortTitle}`;
        }
      };

      const populateContactItems = () => {
        if (!divSel || !subSel || !itemSel) return;
        const div = tree.divisions.find((d) => d.slug === divSel.value);
        const sub = div?.subcategories.find((s) => s.slug === subSel.value);
        const opts = ['<option value="">General Enquiry in Selection</option>'];
        if (sub) {
          sub.items.forEach((it) => {
            opts.push(`<option value="${escHtml(it.slug)}">${escHtml(it.title)}</option>`);
          });
        }
        itemSel.innerHTML = opts.join("");
        updateSelectedBanner();
      };

      const populateContactSubs = () => {
        if (!divSel || !subSel) return;
        const div = tree.divisions.find((d) => d.slug === divSel.value);
        const opts = ['<option value="">All / Entire Division</option>'];
        if (div) {
          div.subcategories.forEach((s) => {
            opts.push(`<option value="${escHtml(s.slug)}">${escHtml(s.title)} (${s.items.length})</option>`);
          });
        }
        subSel.innerHTML = opts.join("");
        populateContactItems();
      };

      const populateCorpMandates = () => {
        if (!corpPillarSel || !corpMandateSel) return;
        const pillar = tree.corporate.find((c) => c.slug === corpPillarSel.value);
        const opts = ['<option value="">General Pillar Discussion</option>'];
        if (pillar) {
          pillar.items.forEach((it) => {
            opts.push(`<option value="${escHtml(it.slug)}">${escHtml(it.title)}</option>`);
          });
        }
        corpMandateSel.innerHTML = opts.join("");
        updateSelectedBanner();
      };

      const syncScopeUI = () => {
        const scope = getScope();
        if (servicePickers) servicePickers.hidden = scope !== "service";
        if (corpPickers) corpPickers.hidden = scope !== "corporate";
        if (divSel) divSel.required = scope === "service";
        if (corpPillarSel) corpPillarSel.required = scope === "corporate";
        setFieldError(divSel, "err-division", "");
        updateSelectedBanner();
      };

      scopeRadios.forEach((r) => r.addEventListener("change", syncScopeUI));
      if (divSel) divSel.addEventListener("change", populateContactSubs);
      if (subSel) subSel.addEventListener("change", populateContactItems);
      if (itemSel) itemSel.addEventListener("change", updateSelectedBanner);
      if (corpPillarSel) corpPillarSel.addEventListener("change", populateCorpMandates);
      if (corpMandateSel) corpMandateSel.addEventListener("change", updateSelectedBanner);

      /* Auto-preselect from URL parameters (?division=...&subcategory=...&service=...&subject=...) */
      const params = new URLSearchParams(window.location.search);
      const qScope = params.get("scope") || "";
      const qDiv = params.get("division") || params.get("category") || "";
      const qSub = params.get("subcategory") || "";
      const qSvc = params.get("service") || "";
      const qSubj = params.get("subject") || "";

      if (qScope === "corporate" || qDiv.startsWith("corporate-")) {
        const corpRadio = contactForm.querySelector('input[name="enquiryScope"][value="corporate"]');
        if (corpRadio) corpRadio.checked = true;
        const cleanSlug = qDiv.replace(/^corporate-/, "");
        if (corpPillarSel && tree.corporate.some((c) => c.slug === cleanSlug)) {
          corpPillarSel.value = cleanSlug;
          populateCorpMandates();
          if (qSvc && corpMandateSel) {
            const matchMandate = Array.from(corpMandateSel.options).find(
              (o) => o.value === qSvc || o.textContent.toLowerCase() === qSvc.toLowerCase()
            );
            if (matchMandate) corpMandateSel.value = matchMandate.value;
          }
        }
      } else if (qDiv === "general-corporate") {
        const genRadio = contactForm.querySelector('input[name="enquiryScope"][value="general"]');
        if (genRadio) genRadio.checked = true;
      } else if (qDiv && divSel) {
        const matchedDiv = tree.divisions.find((d) => d.slug === qDiv);
        if (matchedDiv) {
          divSel.value = matchedDiv.slug;
          populateContactSubs();
          if (qSub && subSel) {
            const matchedSub = matchedDiv.subcategories.find((s) => s.slug === qSub);
            if (matchedSub) {
              subSel.value = matchedSub.slug;
              populateContactItems();
            }
          }
          if (qSvc && itemSel) {
            // Try matching within selected sub, or search across all subs in this division
            let foundOpt = Array.from(itemSel.options).find(
              (o) => o.value === qSvc || o.textContent.toLowerCase() === qSvc.toLowerCase()
            );
            if (!foundOpt) {
              for (const s of matchedDiv.subcategories) {
                const it = s.items.find((x) => x.slug === qSvc || x.title.toLowerCase() === qSvc.toLowerCase());
                if (it && subSel) {
                  subSel.value = s.slug;
                  populateContactItems();
                  foundOpt = Array.from(itemSel.options).find((o) => o.value === it.slug);
                  break;
                }
              }
            }
            if (foundOpt) itemSel.value = foundOpt.value;
          }
        }
      }

      syncScopeUI();
      if (qSubj && subjectInput) {
        subjectInput.value = qSubj;
        subjectManuallyEdited = true;
      }
      updateSelectedBanner();
    });

    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const PHONE_RE = /^[+\d\s\-()]{7,20}$/;

    const validateField = (field) => {
      if (!field) return true;
      const val = field.value.trim();
      if (field === nameInput) {
        if (val.length < 2) {
          setFieldError(nameInput, "err-name", "Please enter your full name (at least 2 characters).");
          return false;
        }
        setFieldError(nameInput, "err-name", "");
      } else if (field === phoneInput) {
        if (!PHONE_RE.test(val)) {
          setFieldError(phoneInput, "err-phone", "Enter a valid phone number (7–20 digits/symbols).");
          return false;
        }
        setFieldError(phoneInput, "err-phone", "");
      } else if (field === emailInput) {
        if (!EMAIL_RE.test(val)) {
          setFieldError(emailInput, "err-email", "Enter a valid email address like you@company.com.");
          return false;
        }
        setFieldError(emailInput, "err-email", "");
      } else if (field === subjectInput) {
        if (val.length < 3) {
          setFieldError(subjectInput, "err-subject", "Please enter a brief subject (at least 3 characters).");
          return false;
        }
        setFieldError(subjectInput, "err-subject", "");
      } else if (field === msgInput) {
        if (val.length < 10) {
          setFieldError(msgInput, "err-message", "Please share at least 10 characters about your requirement.");
          return false;
        }
        setFieldError(msgInput, "err-message", "");
      } else if (field === divSel && getScope() === "service") {
        if (!val) {
          setFieldError(divSel, "err-division", "Please choose a business division for your enquiry.");
          return false;
        }
        setFieldError(divSel, "err-division", "");
      }
      return true;
    };

    [nameInput, phoneInput, emailInput, subjectInput, msgInput, divSel].forEach((el) => {
      if (!el) return;
      let touched = false;
      el.addEventListener("blur", () => {
        touched = true;
        validateField(el);
      });
      el.addEventListener("input", () => {
        if (touched || el.getAttribute("aria-invalid") === "true") validateField(el);
      });
      if (el.tagName === "SELECT") {
        el.addEventListener("change", () => validateField(el));
      }
    });

    contactForm.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const scope = getScope();
      const checks = [
        { el: divSel, ok: scope !== "service" || validateField(divSel) },
        { el: nameInput, ok: validateField(nameInput) },
        { el: phoneInput, ok: validateField(phoneInput) },
        { el: emailInput, ok: validateField(emailInput) },
        { el: subjectInput, ok: validateField(subjectInput) },
        { el: msgInput, ok: validateField(msgInput) },
      ];

      const firstBad = checks.find((c) => !c.ok);
      if (firstBad) {
        firstBad.el?.focus();
        return;
      }

      const divisionSlug =
        scope === "general"
          ? "general-corporate"
          : scope === "corporate"
          ? corpPillarSel?.value || "general-corporate"
          : divSel?.value || "";

      const selectedRoute = document.getElementById("contact-selected-summary")?.textContent || divisionSlug;
      const payload = {
        name: nameInput.value.trim(),
        phone: phoneInput.value.trim(),
        email: emailInput.value.trim(),
        division: divisionSlug,
        subcategory: scope === "service" ? subSel?.value || "" : corpMandateSel?.value || "",
        subject: subjectInput.value.trim(),
        message: `[Selected Service: ${selectedRoute}]\n\n${msgInput.value.trim()}`,
        website: websiteInput?.value || "",
      };

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting Enquiry...";
      }

      try {
        const resp = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await resp.json().catch(() => null);

        if (resp.ok && data && data.ok) {
          if (statusCard) {
            statusCard.classList.remove("is-error");
            statusCard.hidden = false;
            statusCard.innerHTML = `
              <p style="font-weight:800;font-size:1rem;color:var(--scavex-green-accessible);">✓ Enquiry Recorded Successfully</p>
              <p style="margin-top:6px;font-size:0.9rem;">Reference ID: <strong>${escHtml(data.referenceId)}</strong> · Routed to <strong>${escHtml(data.divisionTitle || selectedRoute)}</strong>.</p>
              <p style="margin-top:6px;font-size:0.84rem;color:var(--ink-body);">Our Udumalpet corporate desk will respond during business hours (Mon–Fri, 8:00 AM – 5:00 PM IST).</p>`;
          }
          contactForm.reset();
          subjectManuallyEdited = false;
          showToast(`Enquiry ${data.referenceId} submitted`);
        } else if (resp.status === 422 && data && data.fieldErrors) {
          const map = {
            division: [divSel, "err-division"],
            name: [nameInput, "err-name"],
            phone: [phoneInput, "err-phone"],
            email: [emailInput, "err-email"],
            subject: [subjectInput, "err-subject"],
            message: [msgInput, "err-message"],
          };
          Object.entries(data.fieldErrors).forEach(([k, msg]) => {
            if (map[k]) setFieldError(map[k][0], map[k][1], msg);
          });
        } else {
          throw new Error("Fallback to direct email handoff");
        }
      } catch {
        const fallbackRef = `SCV-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}`;
        const mailBody = `Reference: ${fallbackRef}\nName: ${payload.name}\nPhone: ${payload.phone}\nEmail: ${payload.email}\nSelected Service: ${selectedRoute}\n\n${msgInput.value.trim()}`;
        const mailHref = `mailto:contact@scavex.in?subject=${encodeURIComponent(`[${fallbackRef}] ${payload.subject}`)}&body=${encodeURIComponent(mailBody)}`;
        if (statusCard) {
          statusCard.classList.remove("is-error");
          statusCard.hidden = false;
          statusCard.innerHTML = `
            <p style="font-weight:800;font-size:0.98rem;color:var(--scavex-green-accessible);">Enquiry Brief Prepared (${escHtml(fallbackRef)})</p>
            <p style="margin-top:6px;font-size:0.88rem;">Send your prepared brief directly to <strong>contact@scavex.in</strong> in one click below, or copy it to your clipboard:</p>
            <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px;">
              <a href="${escHtml(mailHref)}" class="btn btn-primary btn-sm">Open in Email App →</a>
              <button type="button" id="copy-enquiry-summary-btn" class="btn btn-secondary btn-sm">Copy Brief</button>
            </div>`;
          document.getElementById("copy-enquiry-summary-btn")?.addEventListener("click", async () => {
            try {
              await navigator.clipboard.writeText(mailBody);
              showToast("Enquiry brief copied");
            } catch {
              showToast("Unable to copy automatically");
            }
          });
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = 'Submit Service Enquiry <span class="btn-arrow" aria-hidden="true">→</span>';
        }
      }
    });
  }

  /* Quick Finder Recently Viewed Section */
  async function renderFinderResults(query) {
    if (!qfBody) return;
    const all = await loadQuickCatalog();
    const q = String(query || "").trim().toLowerCase();
    let recentHtml = "";
    if (!q) {
      try {
        const recent = JSON.parse(window.sessionStorage.getItem(RECENT_KEY) || "[]");
        if (Array.isArray(recent) && recent.length > 0) {
          recentHtml = `
            <div class="ux-qf-group-head">
              <h3>Recently Viewed</h3>
              <span>${recent.length} page${recent.length === 1 ? "" : "s"}</span>
            </div>
            ${recent
              .map(
                (r) => `
              <a href="${escHtml(r.href)}" class="ux-qf-item">
                <div class="ux-qf-info">
                  <div class="ux-qf-meta">Recent History</div>
                  <div class="ux-qf-title">${escHtml(r.title)}</div>
                </div>
                <span aria-hidden="true" style="font-weight:800;color:var(--scavex-green-accessible);flex-shrink:0;">→</span>
              </a>`
              )
              .join("")}`;
        }
      } catch {
        // ignore
      }
    }

    const list = q
      ? all.filter((it) => `${it.title} ${it.type} ${it.desc} ${it.keys}`.toLowerCase().includes(q)).slice(0, 30)
      : all.filter((it) => it.group === "Core Pages" || it.group === "26 Main Divisions").slice(0, 20);

    if (!list.length) {
      qfBody.innerHTML = `<p style="padding:20px;text-align:center;color:var(--ink-muted);font-size:0.88rem;">No matching divisions, services, or corporate pages found for "${escHtml(query)}".</p>`;
      return;
    }

    const order = [
      "Core Pages",
      "26 Main Divisions",
      "Subcategories",
      "Individual Services",
      "Corporate Governance (27–37)",
    ];
    const groupedHtml = order
      .map((grp) => {
        const subset = list.filter((it) => it.group === grp);
        if (!subset.length) return "";
        return `
          <div class="ux-qf-group-head">
            <h3>${escHtml(grp)}</h3>
            <span>${subset.length} result${subset.length === 1 ? "" : "s"}</span>
          </div>
          ${subset
            .map(
              (it) => `
            <a href="${escHtml(it.href)}" class="ux-qf-item">
              <img class="ux-qf-thumb" src="${escHtml(it.img)}" alt="${escHtml(it.title)}" loading="lazy" decoding="async">
              <div class="ux-qf-info">
                <div class="ux-qf-meta">${escHtml(it.type)}</div>
                <div class="ux-qf-title">${escHtml(it.title)}</div>
                <div class="ux-qf-desc">${escHtml(it.desc)}</div>
              </div>
              <span aria-hidden="true" style="font-weight:800;color:var(--scavex-green-accessible);flex-shrink:0;">→</span>
            </a>`
            )
            .join("")}`;
      })
      .join("");

    qfBody.innerHTML = recentHtml + groupedHtml;
  }

  function openQuickFinder() {
    if (typeof finderDialog.showModal === "function") finderDialog.showModal();
    else finderDialog.setAttribute("open", "");
    renderFinderResults(qfInput?.value || "");
    window.setTimeout(() => qfInput?.focus(), 40);
  }

  function closeQuickFinder() {
    if (typeof finderDialog.close === "function" && finderDialog.open) finderDialog.close();
    else finderDialog.removeAttribute("open");
  }

  if (qfClose) qfClose.addEventListener("click", closeQuickFinder);
  finderDialog.addEventListener("click", (e) => {
    if (e.target === finderDialog) closeQuickFinder();
  });
  if (qfInput) qfInput.addEventListener("input", () => renderFinderResults(qfInput.value));

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (finderDialog.open) closeQuickFinder();
      else openQuickFinder();
    }
  });

  /* Mobile Bottom Action Dock (includes Back button on inner pages) */
  const pageBackSource = document.querySelector("[data-smart-back]");
  const isHomePage = curPath === "/" || curPath === "/index.html";
  const mobDock = document.createElement("nav");
  mobDock.className = `ux-mobile-dock${!isHomePage && pageBackSource ? " has-five" : ""}`;
  mobDock.setAttribute("aria-label", "Quick mobile actions");
  mobDock.innerHTML = `
    ${
      !isHomePage && pageBackSource
        ? `<button type="button" class="ux-dock-btn" data-dock-back aria-label="Go Back">
             <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
             <span>Back</span>
           </button>`
        : ""
    }
    <button type="button" class="ux-dock-btn" data-ux-open-search>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <span>Search</span>
    </button>
    <a href="/services" class="ux-dock-btn">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
      <span>Services</span>
    </a>
    <a href="${escHtml(enquireUrl)}" class="ux-dock-btn is-primary">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
      <span>Enquire</span>
    </a>
    <button type="button" class="ux-dock-btn" data-ux-scroll-top>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>
      <span>Top</span>
    </button>`;
  document.body.appendChild(mobDock);
  mobDock.querySelector("[data-dock-back]")?.addEventListener("click", () => {
    handleSmartBack(pageBackSource?.getAttribute("data-fallback-href") || "/");
  });

  /* Desktop Floating Utility Pills (Back + Search Ctrl+K + Back to Top) */
  const deskFloat = document.createElement("div");
  deskFloat.className = "ux-desktop-float";
  deskFloat.innerHTML = `
    ${
      !isHomePage && pageBackSource
        ? `<button type="button" class="ux-float-pill" data-desk-back aria-label="Go Back">
             <span>← Back</span>
           </button>`
        : ""
    }
    <button type="button" class="ux-float-pill" data-ux-open-search aria-label="Search services">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <span>Search</span>
      <span class="ux-kbd-badge">Ctrl K</span>
    </button>
    <button type="button" class="ux-float-pill is-top" data-ux-scroll-top aria-label="Scroll back to top">
      <span>Top ↑</span>
    </button>`;
  document.body.appendChild(deskFloat);
  deskFloat.querySelector("[data-desk-back]")?.addEventListener("click", () => {
    handleSmartBack(pageBackSource?.getAttribute("data-fallback-href") || "/");
  });

  document.querySelectorAll("[data-ux-open-search]").forEach((b) => {
    b.addEventListener("click", openQuickFinder);
  });
  document.querySelectorAll("[data-ux-scroll-top]").forEach((b) => {
    b.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
  });

  const deskTopBtn = deskFloat.querySelector("[data-ux-scroll-top]");
  const syncFloatVisibility = () => {
    const showTop = window.scrollY > 240;
    mobDock.classList.add("is-visible");
    if (deskTopBtn) deskTopBtn.classList.toggle("is-visible", showTop);
  };
  window.addEventListener("scroll", syncFloatVisibility, { passive: true });
  syncFloatVisibility();

  /* Subtle Enterprise Card Spotlight (Desktop hover only, reduced-motion safe) */
  if (!reducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let activeCard = null;
    let rafId = 0;
    document.addEventListener(
      "pointermove",
      (ev) => {
        const card = ev.target?.closest?.(
          ".main-svc-card, .service-card, .lvl2-sub-card, .lvl3-item-card, .corp-cat-card, .why-adv-card, .founder-pillar-card, .about-showcase-card, .founder-exec-card",
        );
        if (!card) return;
        activeCard = card;
        const clientX = ev.clientX;
        const clientY = ev.clientY;
        if (rafId) return;
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          if (!activeCard) return;
          const r = activeCard.getBoundingClientRect();
          activeCard.style.setProperty("--mx", `${Math.round(clientX - r.left)}px`);
          activeCard.style.setProperty("--my", `${Math.round(clientY - r.top)}px`);
        });
      },
      { passive: true },
    );
  }
})();
