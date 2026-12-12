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
      if (catCountStatus) catCountStatus.textContent = `Showing ${visibleCount} of ${cards.length}`;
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
                <span>${sub.capabilities.length} Key Services</span>
                <span>See Details →</span>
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
              Services in ${escapeHtml(cat.shortTitle)} (${cat.subcategories.length})
            </h4>
          </div>

          <div class="exp-sub-grid">
            ${subTiles}
          </div>

          <div class="exp-activities-box">
            <button type="button" id="exp-act-toggle" class="exp-act-toggle-btn" aria-expanded="${isDesktop ? "true" : "false"}" aria-controls="exp-act-pills">
              <span>All Services in ${escapeHtml(cat.shortTitle)} (${allCapabilities.length})</span>
              <span aria-hidden="true">${isDesktop ? "" : "▾"}</span>
            </button>
            <div id="exp-act-pills" class="exp-act-pills" ${isDesktop ? "" : "hidden"}>
              ${capPills}
            </div>
          </div>
        </div>`;

      const actToggleBtn = document.getElementById("exp-act-toggle");
      const actPillsBox = document.getElementById("exp-act-pills");
      if (actToggleBtn && actPillsBox) {
        actToggleBtn.addEventListener("click", () => {
          if (window.innerWidth >= 960) return;
          const expanded = actToggleBtn.getAttribute("aria-expanded") === "true";
          actToggleBtn.setAttribute("aria-expanded", String(!expanded));
          actPillsBox.hidden = expanded;
          const arrow = actToggleBtn.querySelector("span[aria-hidden]");
          if (arrow) arrow.textContent = expanded ? "▾" : "▴";
        });
      }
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

      const matches = [];
      categories.forEach((cat) => {
        cat.subcategories.forEach((sub) => {
          const hay = [cat.title, sub.title, sub.summary, sub.whatItMeans, ...sub.capabilities]
            .join(" ")
            .toLowerCase();
          if (hay.includes(needle)) matches.push({ cat, sub });
        });
      });

      if (countLabel) countLabel.textContent = `${matches.length} matching service${matches.length === 1 ? "" : "s"}`;

      if (matches.length === 0) {
        searchResultsContainer.innerHTML = `
          <div class="info-panel" style="text-align:center;padding:36px 24px;">
            <p style="font-size:1.05rem;font-weight:700;color:var(--ink-primary);">No business activities matched "${escapeHtml(q)}"</p>
            <p style="margin-top:8px;font-size:0.88rem;color:var(--ink-body);">Try terms like ship design, consulting, film, Vastu, textiles, AI, cattle feed, waste, or yoga.</p>
            <button type="button" id="explorer-empty-reset" class="btn btn-primary btn-sm" style="margin-top:16px;">Back to All 12 Divisions</button>
          </div>`;
        document.getElementById("explorer-empty-reset")?.addEventListener("click", () => {
          if (searchInput) searchInput.value = "";
          renderSearch("");
        });
        return;
      }

      searchResultsContainer.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <p style="font-weight:700;color:var(--ink-primary);">Found ${matches.length} service${matches.length === 1 ? "" : "s"} matching "${escapeHtml(q)}"</p>
          <button type="button" id="explorer-search-back" class="btn btn-mint btn-sm">← Back to 12 Divisions</button>
        </div>
        <div class="exp-sub-grid">
          ${matches
          .map(
            ({ cat, sub }) => `
            <a href="${relUrl(`businesses/${encodeURIComponent(sub.slug)}.html`)}" class="exp-sub-tile">
              <div class="exp-sub-thumb">
                <img src="${escapeHtml(relUrl(sub.image))}" alt="${escapeHtml(sub.imageAlt)}" loading="lazy">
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
        </div>`;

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

  if (explorerRoot) {
    if (Array.isArray(window.SCAVEX_CATEGORIES)) {
      initExplorer(window.SCAVEX_CATEGORIES);
    } else {
      import("./catalog-data.js").then(() => {
        if (Array.isArray(window.SCAVEX_CATEGORIES)) {
          initExplorer(window.SCAVEX_CATEGORIES);
        }
      });
    }
  }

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
})();
