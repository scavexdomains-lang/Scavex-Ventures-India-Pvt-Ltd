/* ==========================================================================
   Scavex Ventures India Private Limited — Peak GUI Interactions & Explorer UX
   ========================================================================== */
(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const siteBase = document.documentElement.getAttribute("data-base-prefix") || "";
  const relUrl = (p) => siteBase + String(p || "").replace(/^\/+/, "");

  /* 00. Top Scroll Progress Bar */
  const progressBar = document.getElementById("scroll-progress-bar");
  if (progressBar && !reducedMotion) {
    let ticking = false;
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateProgress);
        }
      },
      { passive: true }
    );
    updateProgress();
  }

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
  }

  /* 03. Mobile Drawer & Filter */
  const mobileOpenBtn = document.getElementById("mobile-menu-open");
  const mobileCloseBtn = document.getElementById("mobile-menu-close");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");
  const mobileFilterInput = document.getElementById("mobile-cat-filter");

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

    mobileDrawer.querySelectorAll("[data-mobile-cat-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("aria-controls");
        const panel = targetId ? document.getElementById(targetId) : null;
        if (!panel) return;
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        panel.hidden = expanded;
      });
    });

    if (mobileFilterInput) {
      mobileFilterInput.addEventListener("input", () => {
        const q = mobileFilterInput.value.trim().toLowerCase();
        mobileDrawer.querySelectorAll(".mobile-cat-group").forEach((group) => {
          const match = !q || group.textContent.toLowerCase().includes(q);
          group.hidden = !match;
          if (q && match) {
            const btn = group.querySelector("[data-mobile-cat-toggle]");
            const items = group.querySelector(".mobile-cat-items");
            if (btn) btn.setAttribute("aria-expanded", "true");
            if (items) items.hidden = false;
          }
        });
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

  /* 05. User-Friendly Category Filter, Counter & Mobile Inline Subcategory Toggles */
  const categoryGrid = document.getElementById("main-categories-grid");
  const filterChips = document.querySelectorAll("[data-cat-group-filter]");
  const catSearchInput = document.getElementById("cat-quick-search");
  const catEmptyMsg = document.getElementById("cat-filter-empty");
  const catCountStatus = document.getElementById("cat-count-status");

  if (categoryGrid) {
    let activeGroup = "all";
    let searchTerm = "";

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
      if (catCountStatus) catCountStatus.textContent = `Showing ${visibleCount} of ${cards.length} Main Services`;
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
    }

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

  /* 08. Contact Form Validation & Submission (/contact.html) */
  const contactForm = document.getElementById("scavex-contact-form");
  if (contactForm) {
    const params = new URLSearchParams(window.location.search);
    const catSelect = document.getElementById("contact-division");
    const subjectInput = document.getElementById("contact-subject");
    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const phoneInput = document.getElementById("contact-phone");
    const msgInput = document.getElementById("contact-message");
    const hpInput = document.getElementById("contact-website");
    const submitBtn = document.getElementById("contact-submit-btn");
    const statusBox = document.getElementById("contact-status-box");

    const preCategory = params.get("category") || params.get("division");
    const preSub = params.get("subcategory");
    const preSubject = params.get("subject");

    if (catSelect && preCategory) {
      const opt = Array.from(catSelect.options).find((o) => o.value === preCategory);
      if (opt) catSelect.value = preCategory;
    }
    if (subjectInput && preSubject) {
      subjectInput.value = preSubject;
    } else if (subjectInput && preSub) {
      subjectInput.value = `Enquiry regarding ${preSub.replace(/-/g, " ")}`;
    }

    const validators = {
      division: (v) => (!v.trim() ? "Please select a business category." : ""),
      subject: (v) => (v.trim().length < 3 ? "Please enter a brief subject (at least 3 characters)." : ""),
      name: (v) => (v.trim().length < 2 ? "Please enter your full name." : ""),
      email: (v) =>
        !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
          ? "Enter an email address in the format you@example.com."
          : "",
      phone: (v) =>
        !/^[+\d\s\-()]{7,20}$/.test(v.trim())
          ? "Enter a valid phone number (7 to 20 characters)."
          : "",
      message: (v) =>
        v.trim().length < 10 ? "Please enter your enquiry details (at least 10 characters)." : "",
    };

    const inputsMap = {
      division: catSelect,
      subject: subjectInput,
      name: nameInput,
      email: emailInput,
      phone: phoneInput,
      message: msgInput,
    };

    function showFieldError(key, msg) {
      const input = inputsMap[key];
      const errEl = document.getElementById(`err-${key}`);
      if (!input || !errEl) return;
      if (msg) {
        input.setAttribute("aria-invalid", "true");
        errEl.textContent = `Error: ${msg}`;
        errEl.hidden = false;
      } else {
        input.removeAttribute("aria-invalid");
        errEl.textContent = "";
        errEl.hidden = true;
      }
    }

    Object.entries(inputsMap).forEach(([key, input]) => {
      if (!input) return;
      input.addEventListener("blur", () => {
        if (!input.value) return;
        showFieldError(key, validators[key](input.value));
      });
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") {
          if (!validators[key](input.value)) showFieldError(key, "");
        }
      });
    });

    function setBanner(type, title, body) {
      if (!statusBox) return;
      statusBox.hidden = false;
      if (type === "success") {
        statusBox.style.background = "#f0fdf4";
        statusBox.style.borderColor = "#86efac";
        statusBox.style.color = "#14532d";
      } else {
        statusBox.style.background = "#fef2f2";
        statusBox.style.borderColor = "#fecaca";
        statusBox.style.color = "#991b1b";
      }
      statusBox.innerHTML = `<p style="font-weight:700;">${title}</p><p style="margin-top:4px;">${body}</p>`;
      statusBox.focus();
    }

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      let firstInvalid = null;

      Object.entries(inputsMap).forEach(([key, input]) => {
        if (!input) return;
        const msg = validators[key](input.value);
        showFieldError(key, msg);
        if (msg && !firstInvalid) firstInvalid = input;
      });

      if (firstInvalid) {
        setBanner("error", "Please Check Highlighted Fields", "Complete all required fields accurately before submitting.");
        firstInvalid.focus();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting Enquiry...";
      }

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            division: catSelect.value,
            subcategory: preSub || "",
            subject: subjectInput.value.trim(),
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            phone: phoneInput.value.trim(),
            message: msgInput.value.trim(),
            website: hpInput ? hpInput.value : "",
          }),
        });

        const data = await res.json();
        if (!res.ok || !data.ok) {
          if (data.fieldErrors) Object.entries(data.fieldErrors).forEach(([k, v]) => showFieldError(k, v));
          setBanner("error", "Unable to Submit Enquiry", data.error || "Please verify your details or email support@scavex.in.");
          return;
        }

        setBanner(
          "success",
          `Enquiry Accepted — Reference ${data.referenceId}`,
          `Your enquiry has been routed under <strong>${data.divisionTitle}</strong>. Thank you for contacting Scavex Ventures India Private Limited.`
        );
        contactForm.reset();
      } catch {
        setBanner("error", "Network Error", "Unable to reach our enquiry service. Please contact support@scavex.in or call +91 93630 65266.");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Submit Business Enquiry";
        }
      }
    });
  }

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

  /* 07B. Smooth Scroll-Spy Navigation for Complete Scrollable Subcategory Pages */
  const spyLinks = Array.from(document.querySelectorAll("[data-scroll-spy]"));
  if (spyLinks.length > 0) {
    const spySections = spyLinks
      .map((a) => ({ link: a, sec: document.getElementById(a.getAttribute("data-scroll-spy")) }))
      .filter((item) => item.sec);

    spyLinks.forEach((a) => {
      a.addEventListener("click", (ev) => {
        const targetId = a.getAttribute("data-scroll-spy");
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
  const pathMatch = window.location.pathname.match(/businesses\/([^/]+)\.html$/);
  const currentBizSlug = pathMatch ? pathMatch[1] : "";
  const enquireUrl = currentBizSlug
    ? relUrl(`contact.html?category=${encodeURIComponent(currentBizSlug)}`)
    : relUrl("contact.html");

  const finderDialog = document.createElement("dialog");
  finderDialog.id = "ux-quick-finder";
  finderDialog.className = "ux-quick-finder";
  finderDialog.setAttribute("aria-label", "Quick search Scavex businesses and services");
  finderDialog.innerHTML = `
    <div class="ux-qf-head">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#027a15" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input id="ux-qf-input" class="ux-qf-input" type="search" placeholder="Search What We Offer, divisions, services, founder…" autocomplete="off">
      <button type="button" id="ux-qf-close" class="ux-qf-close">Close</button>
    </div>
    <div class="ux-qf-chips" aria-label="Quick search topics">
      <button type="button" class="ux-qf-chip" data-qf-topic="">All Highlights</button>
      <button type="button" class="ux-qf-chip" data-qf-topic="ship design">Ship Design</button>
      <button type="button" class="ux-qf-chip" data-qf-topic="astrology">Astrology</button>
      <button type="button" class="ux-qf-chip" data-qf-topic="consulting">Consulting</button>
      <button type="button" class="ux-qf-chip" data-qf-topic="cinema">Cinema &amp; Media</button>
      <button type="button" class="ux-qf-chip" data-qf-topic="textiles">Textiles</button>
      <button type="button" class="ux-qf-chip" data-qf-topic="founder">Founder</button>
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
  async function loadQuickCatalog() {
    if (catalogItemsCache) return catalogItemsCache;
    if (!Array.isArray(window.SCAVEX_CATEGORIES)) {
      try {
        await import("./catalog-data.js");
      } catch {
        // ignore fallback
      }
    }
    const items = [
      { group: "Corporate Pages", type: "Our Group", title: "Home — Scavex Ventures India Pvt Ltd", desc: "Diversified Indian corporate group connecting twelve industries.", img: relUrl("assets/images/scavex-emblem.jpg"), href: relUrl("index.html"), keys: "home group overview" },
      { group: "Corporate Pages", type: "What We Offer", title: "Our Services — 12 Main Categories", desc: "Explore all 12 core business divisions across Scavex Ventures.", img: relUrl("assets/images/divisions/consulting.jpg"), href: relUrl("index.html#what-we-offer"), keys: "industries our services what we offer divisions categories main" },
      { group: "Corporate Pages", type: "Leadership", title: "Mr. P. SenthilBalaji — Founder & Managing Director", desc: "Naval Architecture engineering lineage and Vedic Astrology platform.", img: relUrl("assets/images/founder-senthilbalaji.jpg"), href: relUrl("founder.html"), keys: "founder managing director astrologer naval architect senthilbalaji" },
      { group: "Corporate Pages", type: "Company", title: "About Scavex Ventures", desc: "Corporate background, governance philosophy, mission & vision.", img: relUrl("assets/images/about-corporate.jpg"), href: relUrl("about.html"), keys: "about company profile mission vision background" },
      { group: "Corporate Pages", type: "Ecosystem", title: "Initiatives & Brands — Scavex Uplift & Josiyar.in", desc: "Social welfare initiatives and digital spiritual platform.", img: relUrl("assets/images/divisions/social.jpg"), href: relUrl("initiatives.html"), keys: "initiatives uplift foundation josiyar" },
      { group: "Corporate Pages", type: "Enquiries", title: "Contact Desk & Enquiry Form", desc: "Direct office contact in Udumalpet, Tamil Nadu (+91 93630 65266).", img: relUrl("assets/images/hero/infrastructure.jpg"), href: relUrl("contact.html"), keys: "contact enquiry phone email udumalpet" },
    ];
    if (Array.isArray(window.SCAVEX_CATEGORIES)) {
      window.SCAVEX_CATEGORIES.forEach((cat) => {
        items.push({
          group: "Business Divisions",
          type: `Division ${cat.number}`,
          title: cat.title,
          desc: cat.summary,
          img: relUrl(cat.image),
          href: relUrl(`businesses/${encodeURIComponent(cat.slug)}.html`),
          keys: `${cat.title} ${cat.intro} division`.toLowerCase(),
        });
        cat.subcategories.forEach((sub) => {
          items.push({
            group: "Services",
            type: `${cat.number} · ${cat.shortTitle}`,
            title: sub.title,
            desc: sub.summary,
            img: relUrl(sub.image),
            href: relUrl(`businesses/${encodeURIComponent(sub.slug)}.html`),
            keys: `${sub.title} ${sub.summary} ${sub.capabilities.join(" ")}`.toLowerCase(),
          });
        });
      });
    }
    catalogItemsCache = items;
    return items;
  }

  async function renderFinderResults(query) {
    if (!qfBody) return;
    const all = await loadQuickCatalog();
    const q = String(query || "").trim().toLowerCase();
    const list = q
      ? all.filter((it) => `${it.title} ${it.type} ${it.desc} ${it.keys}`.toLowerCase().includes(q)).slice(0, 24)
      : all.slice(0, 18);

    if (!list.length) {
      qfBody.innerHTML = `<p style="padding:20px;text-align:center;color:var(--ink-muted);font-size:0.88rem;">No matching pages, divisions, or services found for "${escHtml(query)}".</p>`;
      return;
    }

    const order = ["Business Divisions", "Services", "Corporate Pages"];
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

    qfBody.innerHTML = groupedHtml;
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

  /* Mobile Bottom Action Dock */
  const mobDock = document.createElement("nav");
  mobDock.className = "ux-mobile-dock";
  mobDock.setAttribute("aria-label", "Quick mobile actions");
  mobDock.innerHTML = `
    <button type="button" class="ux-dock-btn" data-ux-open-search>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <span>Search</span>
    </button>
    <a href="${escHtml(relUrl("index.html#what-we-offer"))}" class="ux-dock-btn">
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

  /* Desktop Floating Utility Pills (Search Ctrl+K + Back to Top) */
  const deskFloat = document.createElement("div");
  deskFloat.className = "ux-desktop-float";
  deskFloat.innerHTML = `
    <button type="button" class="ux-float-pill" data-ux-open-search aria-label="Search services">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <span>Search</span>
      <span class="ux-kbd-badge">Ctrl K</span>
    </button>
    <button type="button" class="ux-float-pill is-top" data-ux-scroll-top aria-label="Scroll back to top">
      <span>Top ↑</span>
    </button>`;
  document.body.appendChild(deskFloat);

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
})();
