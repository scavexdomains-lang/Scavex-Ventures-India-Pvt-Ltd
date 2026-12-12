function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Animated SVG Bar / Value Progression Graph (used ONLY on analytical, policy, trade volume, or planning pages)
 */
function renderBarGraphWidget({ kicker, title, subtitle, simpleExplain, bars, note }) {
  const maxVal = Math.max(...bars.map((b) => b.value), 100);
  const w = 620;
  const h = 235;
  const padL = 42;
  const padR = 24;
  const padT = 22;
  const padB = 46;
  const chartW = w - padL - padR;
  const chartH = h - padT - padB;
  const barSlot = chartW / bars.length;
  const barW = Math.min(54, barSlot * 0.56);

  return `
  <div class="viz-showcase-card reveal" data-viz-box>
    <div class="viz-header">
      <div>
        <span class="eyebrow-pill"><span class="eyebrow-dot"></span>${esc(kicker)}</span>
        <h3 class="viz-title">${esc(title)}</h3>
        <p class="viz-sub">${esc(subtitle)}</p>
      </div>
      <div class="viz-simple-pill">
        <strong>In Simple Words</strong>
        <span>${esc(simpleExplain)}</span>
      </div>
    </div>

    <div class="viz-body-split">
      <div class="viz-svg-stage">
        <svg viewBox="0 0 ${w} ${h}" class="viz-svg-chart" role="img" aria-label="${esc(title)}">
          ${[0.25, 0.5, 0.75, 1]
            .map((t) => {
              const y = (padT + chartH * (1 - t)).toFixed(1);
              return `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#e2ece5" stroke-width="1" stroke-dasharray="3 3"/>`;
            })
            .join("")}
          <line x1="${padL}" y1="${padT + chartH}" x2="${w - padR}" y2="${padT + chartH}" stroke="#bfd4c5" stroke-width="1.5"/>
          ${bars
            .map((b, idx) => {
              const ratio = b.value / maxVal;
              const bh = (chartH * ratio).toFixed(1);
              const bx = (padL + idx * barSlot + (barSlot - barW) / 2).toFixed(1);
              const by = (padT + chartH - Number(bh)).toFixed(1);
              return `
              <g class="viz-bar-group" style="--bar-delay:${idx * 90}ms;">
                <rect x="${bx}" y="${by}" width="${barW}" height="${bh}" rx="7" fill="${esc(b.color || "var(--div-accent, #027a15)")}" opacity="0.9" class="viz-bar-rect"/>
                <text x="${(Number(bx) + barW / 2).toFixed(1)}" y="${Math.max(14, Number(by) - 6)}" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">${esc(b.badge || `${b.value}%`)}</text>
                <text x="${(Number(bx) + barW / 2).toFixed(1)}" y="${padT + chartH + 18}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">${esc(b.label)}</text>
              </g>`;
            })
            .join("")}
        </svg>
      </div>

      <div class="viz-legend-col" data-interactive-tabs>
        <div class="viz-mini-tabs" role="tablist" aria-label="${esc(title)} points">
          ${bars
            .map(
              (b, idx) => `
            <button type="button" class="viz-mini-tab" role="tab" aria-selected="${idx === 0 ? "true" : "false"}" data-tab-idx="${idx}">
              <span>${esc(b.label)}</span>
              <strong>${esc(b.badge || `${b.value}%`)}</strong>
            </button>`
            )
            .join("")}
        </div>
        <div class="viz-mini-panels">
          ${bars
            .map(
              (b, idx) => `
            <div class="viz-mini-panel" role="tabpanel" data-panel-idx="${idx}" ${idx === 0 ? "" : "hidden"}>
              <strong>${esc(b.label)}</strong>
              <p>${esc(b.detail)}</p>
            </div>`
            )
            .join("")}
        </div>
      </div>
    </div>
    <p class="viz-footnote">${esc(note)}</p>
  </div>`;
}

/**
 * Animated SVG Growth / Adoption Curve Graph (Digital, AI, Agri Yield, Market Expansion)
 */
function renderCurveGraphWidget({ kicker, title, subtitle, simpleExplain, points, note }) {
  const w = 640;
  const h = 235;
  const padL = 44;
  const padR = 32;
  const padT = 26;
  const padB = 46;
  const chartW = w - padL - padR;
  const chartH = h - padT - padB;
  const coords = points.map((p, i) => {
    const x = padL + (i / Math.max(points.length - 1, 1)) * chartW;
    const y = padT + chartH * (1 - p.value / 100);
    return { ...p, x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
  });

  const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`).join(" ");
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${padT + chartH} L ${coords[0].x} ${padT + chartH} Z`;

  return `
  <div class="viz-showcase-card reveal" data-viz-box>
    <div class="viz-header">
      <div>
        <span class="eyebrow-pill"><span class="eyebrow-dot"></span>${esc(kicker)}</span>
        <h3 class="viz-title">${esc(title)}</h3>
        <p class="viz-sub">${esc(subtitle)}</p>
      </div>
      <div class="viz-simple-pill">
        <strong>In Simple Words</strong>
        <span>${esc(simpleExplain)}</span>
      </div>
    </div>

    <div class="viz-body-split">
      <div class="viz-svg-stage">
        <svg viewBox="0 0 ${w} ${h}" class="viz-svg-chart" role="img" aria-label="${esc(title)}">
          <defs>
            <linearGradient id="vizAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--div-accent, #027a15)" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="var(--div-accent, #027a15)" stop-opacity="0.02"/>
            </linearGradient>
          </defs>
          ${[0.25, 0.5, 0.75, 1]
            .map((t) => {
              const y = (padT + chartH * (1 - t)).toFixed(1);
              return `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#e3edf1" stroke-width="1" stroke-dasharray="3 3"/>`;
            })
            .join("")}
          <path d="${areaPath}" fill="url(#vizAreaGrad)" class="viz-area-fill"/>
          <path d="${linePath}" fill="none" stroke="var(--div-accent, #027a15)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" class="viz-line-draw"/>
          ${coords
            .map(
              (c, idx) => `
            <g class="viz-node-group" style="--bar-delay:${idx * 110}ms;">
              <circle cx="${c.x}" cy="${c.y}" r="6.5" fill="#ffffff" stroke="var(--div-accent, #027a15)" stroke-width="3"/>
              <text x="${c.x}" y="${Math.max(15, c.y - 12)}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">${esc(c.badge || c.label)}</text>
              <text x="${c.x}" y="${padT + chartH + 20}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">${esc(c.short || c.label)}</text>
            </g>`
            )
            .join("")}
        </svg>
      </div>

      <div class="viz-legend-col" data-interactive-tabs>
        <div class="viz-mini-tabs" role="tablist" aria-label="${esc(title)} stages">
          ${coords
            .map(
              (c, idx) => `
            <button type="button" class="viz-mini-tab" role="tab" aria-selected="${idx === 0 ? "true" : "false"}" data-tab-idx="${idx}">
              <span>Stage 0${idx + 1} · ${esc(c.label)}</span>
              <strong>${esc(c.badge || "")}</strong>
            </button>`
            )
            .join("")}
        </div>
        <div class="viz-mini-panels">
          ${coords
            .map(
              (c, idx) => `
            <div class="viz-mini-panel" role="tabpanel" data-panel-idx="${idx}" ${idx === 0 ? "" : "hidden"}>
              <strong>${esc(c.label)}</strong>
              <p>${esc(c.detail)}</p>
            </div>`
            )
            .join("")}
        </div>
      </div>
    </div>
    <p class="viz-footnote">${esc(note)}</p>
  </div>`;
}

/**
 * Animated SVG Multi-Ring / Allocation Donut Graph (Finance, Recycling, Nutrition, Wellbeing Mix)
 */
function renderDonutGraphWidget({ kicker, title, subtitle, simpleExplain, segments, centerTitle, centerSub, note }) {
  const total = segments.reduce((s, seg) => s + seg.weight, 0);
  const r = 68;
  const c = 2 * Math.PI * r;
  let offset = 0;

  return `
  <div class="viz-showcase-card reveal" data-viz-box>
    <div class="viz-header">
      <div>
        <span class="eyebrow-pill"><span class="eyebrow-dot"></span>${esc(kicker)}</span>
        <h3 class="viz-title">${esc(title)}</h3>
        <p class="viz-sub">${esc(subtitle)}</p>
      </div>
      <div class="viz-simple-pill">
        <strong>In Simple Words</strong>
        <span>${esc(simpleExplain)}</span>
      </div>
    </div>

    <div class="viz-body-split viz-donut-split">
      <div class="viz-svg-stage viz-donut-stage">
        <svg viewBox="0 0 210 210" class="viz-donut-svg" role="img" aria-label="${esc(title)}">
          <circle cx="105" cy="105" r="${r}" fill="none" stroke="#ebf2ee" stroke-width="22"/>
          ${segments
            .map((seg, idx) => {
              const frac = seg.weight / total;
              const dash = (frac * c).toFixed(2);
              const dashOffset = (-offset * c).toFixed(2);
              offset += frac;
              return `<circle cx="105" cy="105" r="${r}" fill="none" stroke="${esc(seg.color)}" stroke-width="22" stroke-dasharray="${dash} ${c.toFixed(2)}" stroke-dashoffset="${dashOffset}" transform="rotate(-90 105 105)" class="viz-donut-seg" style="--seg-delay:${idx * 100}ms;"/>`;
            })
            .join("")}
          <text x="105" y="100" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">${esc(centerTitle)}</text>
          <text x="105" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">${esc(centerSub)}</text>
        </svg>
      </div>

      <div class="viz-legend-col" data-interactive-tabs>
        <div class="viz-mini-tabs" role="tablist" aria-label="${esc(title)} segments">
          ${segments
            .map(
              (seg, idx) => `
            <button type="button" class="viz-mini-tab" role="tab" aria-selected="${idx === 0 ? "true" : "false"}" data-tab-idx="${idx}">
              <span style="display:inline-flex;align-items:center;gap:8px;">
                <i style="width:10px;height:10px;border-radius:3px;background:${esc(seg.color)};display:inline-block;"></i>
                ${esc(seg.label)}
              </span>
              <strong>${seg.weight}%</strong>
            </button>`
            )
            .join("")}
        </div>
        <div class="viz-mini-panels">
          ${segments
            .map(
              (seg, idx) => `
            <div class="viz-mini-panel" role="tabpanel" data-panel-idx="${idx}" ${idx === 0 ? "" : "hidden"}>
              <strong>${esc(seg.label)} (${seg.weight}%)</strong>
              <p>${esc(seg.detail)}</p>
            </div>`
            )
            .join("")}
        </div>
      </div>
    </div>
    <p class="viz-footnote">${esc(note)}</p>
  </div>`;
}

/**
 * Interactive Naval Hull Architecture Blueprint Visual (Maritime Division & Subcategories — NOT a generic chart)
 */
function renderMaritimeBlueprintWidget({ title, subtitle, zones, note }) {
  return `
  <div class="viz-showcase-card viz-maritime-card reveal" data-viz-box>
    <div class="viz-header">
      <div>
        <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Interactive Vessel &amp; Engineering Blueprint</span>
        <h3 class="viz-title">${esc(title)}</h3>
        <p class="viz-sub">${esc(subtitle)}</p>
      </div>
      <div class="viz-simple-pill">
        <strong>In Simple Words</strong>
        <span>Click any vessel zone below to see what Scavex coordinates from concept drawings to statutory clearance.</span>
      </div>
    </div>

    <div class="viz-blueprint-canvas" data-interactive-tabs>
      <svg viewBox="0 0 680 200" class="viz-blueprint-svg" role="img" aria-label="Commercial Vessel Elevation Blueprint">
        <!-- Fine Grid Background -->
        <defs>
          <pattern id="bpGridSmall" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#d9eaf5" stroke-width="0.7"/>
          </pattern>
        </defs>
        <rect width="680" height="200" rx="12" fill="#f5fafd" stroke="#cde1ef"/>
        <rect width="680" height="200" rx="12" fill="url(#bpGridSmall)"/>
        <!-- Waterline -->
        <line x1="26" y1="142" x2="654" y2="142" stroke="#0369a1" stroke-width="1.4" stroke-dasharray="6 4" opacity="0.65"/>
        <!-- Ship Hull & Superstructure (Animated Draw) -->
        <path d="M 62 118 L 118 158 L 548 158 C 588 158 618 136 628 112 L 538 112 L 516 96 L 154 96 L 138 118 Z" fill="#ffffff" stroke="#0369a1" stroke-width="2.2" class="viz-line-draw"/>
        <!-- Deckhouse / Bridge -->
        <path d="M 164 96 L 164 46 L 246 46 L 264 68 L 264 96" fill="#eaf5fc" stroke="#0369a1" stroke-width="1.8" class="viz-line-draw"/>
        <rect x="176" y="54" width="38" height="12" rx="2" fill="#ffffff" stroke="#0369a1" stroke-width="1.2"/>
        <!-- Cargo Holds & Machinery Markers -->
        <rect x="292" y="102" width="68" height="44" rx="3" fill="none" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="4 3"/>
        <rect x="374" y="102" width="68" height="44" rx="3" fill="none" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="4 3"/>
        <rect x="456" y="102" width="68" height="44" rx="3" fill="none" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="4 3"/>
        <circle cx="204" cy="126" r="14" fill="none" stroke="#0369a1" stroke-width="1.4" stroke-dasharray="3 3"/>
        <!-- Zone Callout Pins -->
        <text x="38" y="30" font-size="9.5" font-family="monospace" font-weight="700" fill="#0369a1">GENERAL ARRANGEMENT // PROFILE ELEVATION</text>
        <text x="38" y="182" font-size="9" font-family="monospace" fill="#475569">L.O.A. CONCEPT REFERENCE · IRS / DNV COORDINATION · OWNER SUPERVISION</text>
      </svg>

      <div class="viz-zone-tabs" role="tablist" aria-label="Vessel Technical Zones">
        ${zones
          .map(
            (z, idx) => `
          <button type="button" class="viz-mini-tab" role="tab" aria-selected="${idx === 0 ? "true" : "false"}" data-tab-idx="${idx}">
            <span>Zone 0${idx + 1} · ${esc(z.label)}</span>
            <strong>Inspect →</strong>
          </button>`
          )
          .join("")}
      </div>
      <div class="viz-mini-panels" style="margin-top:12px;">
        ${zones
          .map(
            (z, idx) => `
          <div class="viz-mini-panel" role="tabpanel" data-panel-idx="${idx}" ${idx === 0 ? "" : "hidden"}>
            <strong>${esc(z.label)}</strong>
            <p>${esc(z.detail)}</p>
          </div>`
          )
          .join("")}
      </div>
    </div>
    <p class="viz-footnote">${esc(note)}</p>
  </div>`;
}

/**
 * Interactive Visual Flow / Constellation / Compass / Studio Storyboard Widget
 * (Tailored for Cultural/Vasthu, Cinema Production Stages, Industrial Trade Routes, Social Bridges)
 */
function renderVisualStageFlowWidget({ kicker, title, subtitle, simpleExplain, nodes, note, variant = "flow" }) {
  return `
  <div class="viz-showcase-card viz-variant-${esc(variant)} reveal" data-viz-box>
    <div class="viz-header">
      <div>
        <span class="eyebrow-pill"><span class="eyebrow-dot"></span>${esc(kicker)}</span>
        <h3 class="viz-title">${esc(title)}</h3>
        <p class="viz-sub">${esc(subtitle)}</p>
      </div>
      <div class="viz-simple-pill">
        <strong>In Simple Words</strong>
        <span>${esc(simpleExplain)}</span>
      </div>
    </div>

    <div class="viz-flow-board" data-interactive-tabs>
      <div class="viz-flow-rail" role="tablist" aria-label="${esc(title)}">
        ${nodes
          .map(
            (n, idx) => `
          <button type="button" class="viz-flow-node" role="tab" aria-selected="${idx === 0 ? "true" : "false"}" data-tab-idx="${idx}">
            <span class="viz-flow-badge">${esc(n.code)}</span>
            <strong>${esc(n.title)}</strong>
            <small>${esc(n.tag)}</small>
          </button>`
          )
          .join("")}
      </div>
      <div class="viz-flow-detail" aria-live="polite">
        ${nodes
          .map(
            (n, idx) => `
          <div class="viz-flow-panel" role="tabpanel" data-panel-idx="${idx}" ${idx === 0 ? "" : "hidden"}>
            <div class="viz-flow-panel-copy">
              <span class="sub-panel-kicker">${esc(n.code)} · ${esc(n.tag)}</span>
              <h4>${esc(n.title)}</h4>
              <p>${esc(n.detail)}</p>
            </div>
            ${n.outcome ? `<div class="viz-flow-outcome"><span>Client Outcome</span><strong>${esc(n.outcome)}</strong></div>` : ""}
          </div>`
          )
          .join("")}
      </div>
    </div>
    <p class="viz-footnote">${esc(note)}</p>
  </div>`;
}

/**
 * Curated Multi-Photo Showcase Collage (Guarantees 3-4 clean Light-UI photos on EVERY Division & Category page!)
 */
export function renderRichVisualGallery({ heading, subtitle, items, variant = "mosaic" }) {
  return `
  <section class="section">
    <div class="container">
      <div class="viz-gallery-head reveal">
        <div>
          <span class="eyebrow-pill"><span class="eyebrow-dot"></span>Visual Showcase</span>
          <h3 class="viz-title">${esc(heading)}</h3>
          <p class="viz-sub">${esc(subtitle)}</p>
        </div>
      </div>
      <div class="rich-photo-grid variant-${esc(variant)} reveal">
        ${items
          .map(
            (it, idx) => `
          <a href="${esc(it.href)}" class="rich-photo-card ${idx === 0 ? "is-featured" : ""}">
            <div class="rich-photo-img-wrap">
              <img src="${esc(it.src)}" alt="${esc(it.alt)}" loading="lazy" />
            </div>
            <div class="rich-photo-caption">
              <span>${esc(it.tag || `Visual 0${idx + 1}`)}</span>
              <strong>${esc(it.title)}</strong>
            </div>
          </a>`
          )
          .join("")}
      </div>
    </div>
  </section>`;
}

/**
 * 12 DIVISION-SPECIFIC VISUAL & GRAPH MODULES
 * Some divisions use data graphs (Consulting, Tech/Finance, Politics, Agriculture, Environment);
 * others use blueprints, studio timelines, directional wheels, trade routes, and social bridges.
 */
export function renderDivisionVisualStudio(cat) {
  switch (cat.slug) {
    case "corporate-consulting":
      return renderBarGraphWidget({
        kicker: "Interactive Strategic Allocation Chart",
        title: "Balanced Corporate Advisory Focus Across Key Business Levers",
        subtitle: "Click any lever to inspect how Scavex balances planning, operations, branding, research, and financial readiness.",
        simpleExplain: "Instead of fragmented advice from separate vendors, Scavex aligns strategy, HR, marketing, and operations together.",
        bars: [
          { label: "Planning", badge: "Priority", value: 92, color: "#027a15", detail: "Structured business plans, KPI roadmaps, and departmental goal alignment for growing promoters and directors." },
          { label: "Operations", badge: "Core", value: 86, color: "#15803d", detail: "Workflow mapping, bottleneck removal, HR structuring, and repeatable operational controls." },
          { label: "Market & Brand", badge: "Growth", value: 80, color: "#1b9c85", detail: "Independent customer research, positioning messaging, and go-to-market differentiation." },
          { label: "Tech & E-Com", badge: "Digital", value: 76, color: "#0e7490", detail: "Practical AI workflow automation, e-commerce channels, and ledger optimisation." },
          { label: "Finance Scope", badge: "Advisory", value: 72, color: "#9a7102", detail: "Commercial budgeting, financial readiness documentation, and tax-aware planning boundaries." },
        ],
        note: "Illustrative division capability weightings reflecting Scavex's stated corporate consulting scope (not historical client financials).",
      });

    case "maritime-engineering":
      return renderMaritimeBlueprintWidget({
        title: "Maritime Engineering, Supervision & Classification Architecture",
        subtitle: "A structured overview of how ship design, shipyard build supervision, IRS/DNV coordination, and Indian OEM sourcing work together.",
        zones: [
          { label: "Hull & Naval Design", detail: "Vessel layout concepts, structural general arrangements, stability calculations, and technical research for commercial and specialised craft." },
          { label: "Machinery & Make-in-India OEMs", detail: "Propulsion coordination, foreign OEM liaison, local marine equipment adaptation, and domestic manufacturing facilitation." },
          { label: "IRS & DNV Classification Desk", detail: "Managing drawing submissions, surveyor inspection queries, and rule compliance records with recognised classification societies." },
          { label: "Owner Rep & Shipyard Build", detail: "On-site shipyard supervision, milestone tracking, quality observation reports, and sea-trial documentation for vessel owners." },
        ],
        note: "Consultancy and technical coordination only; statutory vessel certificates remain issued solely by flag states and recognised classification societies.",
      });

    case "cinema-media":
      return renderVisualStageFlowWidget({
        kicker: "Creative Production Lifecycle",
        title: "Interactive Script-to-Screen & Cinema Operations Flow",
        subtitle: "See how story development, filming, post-production, theatre exhibition, and live entertainment connect cleanly.",
        simpleExplain: "Scavex handles both creative storytelling and the commercial business of cinema exhibition and events.",
        variant: "cinema",
        nodes: [
          { code: "STAGE 01", title: "Story & Screenplay", tag: "Development", detail: "Original story ideation, structured screenplay architecture, dialogue treatment, and pre-production concept packs.", outcome: "Camera-ready narrative blueprints" },
          { code: "STAGE 02", title: "Production & Crew", tag: "Execution", detail: "Scheduled shooting logistics, studio coordination, visual craft, and audio-visual post-production workflows.", outcome: "Mastered theatrical & digital assets" },
          { code: "STAGE 03", title: "Distribution & Theatres", tag: "Exhibition", detail: "Film release coordination, theatre and multiplex operational oversight, and audience reach strategies.", outcome: "Commercial exhibition readiness" },
          { code: "STAGE 04", title: "Live Events & Media", tag: "Experiential", detail: "Corporate launches, film promotions, cultural showcases, and multi-format brand entertainment programmes.", outcome: "Engaging audience experiences" },
        ],
        note: "Represents listed cinema, content, and exhibition business activities under Scavex Ventures India Private Limited.",
      });

    case "astrology-spirituality":
      return renderVisualStageFlowWidget({
        kicker: "Traditional Knowledge & Josiyar.in",
        title: "Interactive Guide to Astrology, Vasthu, Rituals & Spiritual Travel",
        subtitle: "Explore authentic Indian spiritual disciplines alongside the digital Josiyar.in platform in everyday language.",
        simpleExplain: "Traditional consultations, certified-respectful spiritual items, rituals, and pilgrimage tours organised under one transparent company.",
        variant: "cultural",
        nodes: [
          { code: "TRADITION 01", title: "Astrology & Palmistry", tag: "Consultation", detail: "Vedic horoscope reading, numerology, prashanam, and palmistry consultations accessible online or directly.", outcome: "Thoughtful traditional guidance" },
          { code: "TRADITION 02", title: "Vasthu & Rituals", tag: "Guidance", detail: "Traditional Vasthu Shastra spatial assessments alongside organised poojas, religious ceremonies, and discourses.", outcome: "Culturally aligned environments" },
          { code: "TRADITION 03", title: "Gemstones & Yantras", tag: "Spiritual Items", detail: "Curated gemstones, talismans, yantras, and sacred articles supplied with respectful description.", outcome: "Transparent product sourcing" },
          { code: "PLATFORM 04", title: "Josiyar.in & Pilgrimage", tag: "Digital & Travel", detail: "Structured digital consultations via Josiyar.in plus coordinated pilgrimage tours by land, sea, and air.", outcome: "Accessible heritage & travel" },
        ],
        note: "Services represent traditional and cultural beliefs; operated transparently with clear distinction via https://josiyar.in/.",
      });

    case "political-public-affairs":
      return renderBarGraphWidget({
        kicker: "Public Affairs & Campaign Effort Balance",
        title: "Strategic Communication & Institutional Coordination Mix",
        subtitle: "An analytical breakdown of lawful research, communication craft, campaign orchestration, and corporate-government liaison.",
        simpleExplain: "Modern public campaigns and corporate policy representation succeed through structured research and clear public communication.",
        bars: [
          { label: "Policy Research", badge: "90%", value: 90, color: "#1e40af", detail: "Tracking legislative calendars, parliamentary briefings, and sector-specific regulatory changes objectively." },
          { label: "Voter Outreach", badge: "85%", value: 85, color: "#1d4ed8", detail: "Data-informed outreach sequencing, booth-level demographic mapping, and feedback synthesis." },
          { label: "Speech & PR", badge: "82%", value: 82, color: "#2563eb", detail: "High-impact speeches, stage oration preparation, media messaging, and public image alignment." },
          { label: "Corp. Liaison", badge: "78%", value: 78, color: "#3b82f6", detail: "Lawful representation of industry viewpoints and structured corporate-government dialogue facilitation." },
        ],
        note: "Non-partisan professional consulting conducted strictly under Indian election laws, disclosure standards, and anti-corruption rules.",
      });

    case "industrial-trade":
      return renderVisualStageFlowWidget({
        kicker: "Multi-Sector Supply Chain Architecture",
        title: "End-to-End Industrial Trading & Third-Party Manufacturing Flow",
        subtitle: "Follow how Scavex coordinates industrial machinery, metals, electronics, textiles, foods, printing, and medical supplies.",
        simpleExplain: "From raw industrial alloys and looms to medical equipment, Scavex manages B2B sourcing, documentation, and wholesale supply.",
        variant: "industrial",
        nodes: [
          { code: "STEP 01", title: "Vendor & Spec Audit", tag: "Sourcing", detail: "Match buyer technical specifications across machinery, metals, electronics, textiles, printing materials, and food ingredients.", outcome: "Verified supply specifications" },
          { code: "STEP 02", title: "Quality & Licensing Gate", tag: "Compliance", detail: "Check applicable export/import licences, third-party pharma/medical approvals, and licensed beverage documentation.", outcome: "Regulation-aligned procurement" },
          { code: "STEP 03", title: "Consolidation & Trade", tag: "Logistics", detail: "Coordinate import-export freight, spares, lubricants, wholesale garments, and warehouse distribution schedules.", outcome: "Reliable B2B trade fulfilment" },
          { code: "STEP 04", title: "After-Sales & Spares", tag: "Continuity", detail: "Ongoing equipment maintenance coordination, textile machinery parts, and recurring industrial consumables.", outcome: "Long-term operational uptime" },
        ],
        note: "Regulated categories (beverages, medical devices, medicinal molecules) operate solely under required statutory licences and third-party approvals.",
      });

    case "technology-finance":
      return renderCurveGraphWidget({
        kicker: "Digital Maturity & Fintech Readiness Curve",
        title: "Progression From Digital Automation to Next-Gen Enterprise Platforms",
        subtitle: "Explore how organisations move from foundational digital workflows into AI, blockchain, and structured financial advisory.",
        simpleExplain: "Adopt digital tools step by step — starting with practical AI efficiency before complex blockchain architecture.",
        points: [
          { label: "Digital Audit", short: "01 Audit", badge: "Baseline", value: 28, detail: "Identify manual bottlenecks in customer journeys, finance tracking, and legacy workflows." },
          { label: "AI Integration", short: "02 AI Ops", badge: "+45% Focus", value: 56, detail: "Deploy practical AI tools for data triage, marketing automation, and internal team efficiency." },
          { label: "Ledger & Web3 Tech", short: "03 Tech Build", badge: "Architecture", value: 78, detail: "Develop compliant blockchain traceability, token architecture, and digital wallet engineering." },
          { label: "Advisory Alignment", short: "04 Fin Scale", badge: "Scale Ready", value: 94, detail: "Pair technology platforms with general financial consulting within strict AML/KYC boundaries." },
        ],
        note: "Illustrative capability progression curve. Regulated virtual digital asset, exchange, or investment activities are never promoted without statutory permissions.",
      });

    case "agriculture-animal-husbandry":
      return renderCurveGraphWidget({
        kicker: "Agronomy & Farm Productivity Cycle",
        title: "Seasonal Crop & Soil Improvement Response Trajectory",
        subtitle: "Observe the four-phase pathway linking soil conditioning, organic catalysts, mechanisation, and livestock nutrition.",
        simpleExplain: "Healthy soil and nutritious cattle feed reinforce one another to support resilient, productive farms.",
        points: [
          { label: "Soil Conditioning", short: "01 Soil Base", badge: "Foundation", value: 32, detail: "Apply soil improvement formulations and moisture-saturation inputs to prepare root-zone balance." },
          { label: "Catalysts & Organics", short: "02 Nutrition", badge: "Active Growth", value: 64, detail: "Introduce nutritional fertilisers, agricultural catalysts, and certified organic farming practices." },
          { label: "Modern Equipment", short: "03 Mechanise", badge: "Efficiency", value: 82, detail: "Deploy modern farm machinery and sprayers to cut field wastage and improve sowing uniformity." },
          { label: "Livestock & Feed Cycle", short: "04 Dairy Sync", badge: "Resilience", value: 92, detail: "Deliver compound cattle feed and mineral mixes supporting dairy herds alongside crop continuity." },
        ],
        note: "Conceptual agronomic progression curve demonstrating Scavex's integrated agricultural and livestock supply scope.",
      });

    case "infrastructure-real-estate":
      return renderBarGraphWidget({
        kicker: "Civil Engineering & Infrastructure Delivery Scope",
        title: "Resource & Coordination Intensity Across Civil Development Pillars",
        subtitle: "Compare coordination requirements across building construction, real estate, water canals, and permitted mineral extraction.",
        simpleExplain: "Large civil builds require disciplined sequencing across permits, materials, water engineering, and site safety.",
        bars: [
          { label: "Civil & Buildings", badge: "Core Build", value: 90, color: "#9a3412", detail: "Residential, commercial, and industrial civil works coordinated around structural schedules and quality milestones." },
          { label: "Water & Canals", badge: "Hydro Works", value: 84, color: "#0e7490", detail: "Canal construction, watershed lining, pumping systems, and municipal/farm water distribution infrastructure." },
          { label: "Real Estate Dev", badge: "Land & Dev", value: 78, color: "#b45309", detail: "Property development concepts, site feasibility reviews, and commercial space planning." },
          { label: "Mineral Handling", badge: "Licensed", value: 70, color: "#475569", detail: "Mining and mineral processing operations executed strictly upon securing applicable statutory leases and clearances." },
        ],
        note: "Industry-aligned visual weights; all mineral and civil works are subject to statutory clearances, RERA/municipal approvals, and mining leases.",
      });

    case "environmental-management":
      return renderDonutGraphWidget({
        kicker: "Circular Material Recovery Framework",
        title: "Five Regulated Industrial Waste & Recovery Streams",
        subtitle: "Interact with each segment to understand how Scavex structures collection, sorting, recycling, and responsible disposal.",
        simpleExplain: "Instead of single-path landfill dumping, industrial scrap is separated by material class for responsible recovery.",
        centerTitle: "CIRCULAR",
        centerSub: "5 RECOVERY STREAMS",
        segments: [
          { label: "Metallic & Alloy Scrap", weight: 28, color: "#0f766e", detail: "Collection, grading, and smelting-channel routing of ferrous and non-ferrous manufacturing scrap." },
          { label: "Electronic Waste", weight: 24, color: "#0284c7", detail: "Responsible dismantling and recovery pathways for IT hardware, circuit assemblies, and electrical scrap." },
          { label: "Industrial & Process", weight: 22, color: "#03a61c", detail: "Scheduled factory waste handling, packaging recovery, and secondary raw-material diversion." },
          { label: "Chemical Streams", weight: 16, color: "#b45309", detail: "Strictly segregated handling and authorised processing coordination for chemical industrial by-products." },
          { label: "Satellite & Specialised", weight: 10, color: "#475569", detail: "Technical coordination around high-spec aerospace/satellite-related scrap materials within applicable rules." },
        ],
        note: "Conceptual stream allocation highlighting Scavex's stated waste categories; handled solely via permitted facilities and environmental rules.",
      });

    case "social-development":
      return renderVisualStageFlowWidget({
        kicker: "Institutional & Community Facilitation Model",
        title: "How Scavex Uplift India Foundation Connects Communities to Opportunity",
        subtitle: "Explore our structured, non-governmental support bridge linking local talent with entrepreneurship and welfare schemes.",
        simpleExplain: "We help citizens and micro-entrepreneurs understand and access eligible government support without misleading claims.",
        variant: "social",
        nodes: [
          { code: "PILLAR 01", title: "Entrepreneurship", tag: "Livelihood", detail: "Practical mentoring, small-enterprise structuring, and local self-employment readiness workshops.", outcome: "Confident micro-founders" },
          { code: "PILLAR 02", title: "State Scheme Awareness", tag: "State Frameworks", detail: "Translating Tamil Nadu and state welfare eligibility criteria into plain language for citizens and rural groups.", outcome: "Informed documentation prep" },
          { code: "PILLAR 03", title: "Central Scheme Desk", tag: "National Initiatives", detail: "Structured guidance on MSME, skill, and community-level central scheme documentation workflows.", outcome: "Smoother application readiness" },
          { code: "PILLAR 04", title: "Social Welfare Action", tag: "Community", detail: "Independent non-profit foundation outreach carefully separated from Scavex's commercial divisions.", outcome: "Transparent social impact" },
        ],
        note: "Scavex Uplift India Foundation operates independently; facilitation does not constitute government ownership or guaranteed scheme approval.",
      });

    case "sports-wellness":
    default:
      return renderDonutGraphWidget({
        kicker: "Balanced Corporate & Personal Wellbeing Mix",
        title: "Four Pillars of Scavex Sports, Yoga & Natural Wellness",
        subtitle: "Click any wellbeing pillar to inspect practical programmes for sports teams, corporates, and individuals.",
        simpleExplain: "Combines structured physical fitness, calm yoga practices, team-building events, and natural herbal daily products.",
        centerTitle: "WELLBEING",
        centerSub: "4 ACTIVE PILLARS",
        segments: [
          { label: "Sports Consulting", weight: 28, color: "#0d9488", detail: "Sports team management, tournament planning coordination, and athletic facility consulting." },
          { label: "Corporate Wellness", weight: 26, color: "#027a15", detail: "Workplace ergonomics workshops, outdoor team-building retreats, and stress-resilience sessions." },
          { label: "Yoga & Coaching", weight: 26, color: "#1b9c85", detail: "Guided yoga sessions, breathing awareness, flexibility training, and personal fitness routines." },
          { label: "Herbal & Natural Goods", weight: 20, color: "#9a7102", detail: "Traditional botanical and natural lifestyle formulations presented cleanly without unsupported medical claims." },
        ],
        note: "Wellness and coaching programmes complement healthy lifestyles and make no medical or curative claims.",
      });
  }
}

/**
 * 39 CATEGORY-SPECIFIC VISUAL MODULES
 * Intelligently alternates between Analytical Graphs (only where numbers/curves fit),
 * Architectural/Engineering Schematics, Directional/Cultural Systems, and Flow Diagrams.
 */
export function renderCategoryVisualModule(cat, sub) {
  switch (sub.slug) {
    /* DIVISION 01: CORPORATE CONSULTING */
    case "business-management-consulting":
      return renderBarGraphWidget({
        kicker: "Management Consulting Impact Focus",
        title: "Where Management Consulting Creates Organisational Strength",
        subtitle: "Visual breakdown of core management pillars addressed in Scavex corporate engagements.",
        simpleExplain: "Clarifies roles, tightens workflows, and aligns marketing and finance so expanding firms run smoothly.",
        bars: [
          { label: "Org & HR", badge: "Clarity", value: 90, color: "#027a15", detail: "Defines clear reporting lines, role accountability, and talent retention frameworks." },
          { label: "Workflow Ops", badge: "Speed", value: 86, color: "#15803d", detail: "Removes duplicated approvals and maps standard operating procedures across teams." },
          { label: "Market & Brand", badge: "Reach", value: 82, color: "#1b9c85", detail: "Sharpens buyer messaging and competitive positioning backed by structured research." },
          { label: "Tax & Compliance", badge: "Structure", value: 74, color: "#9a7102", detail: "Organises commercial records and coordinates tax-aware business planning alongside licensed auditors." },
        ],
        note: "Non-audit corporate advisory framework; statutory audit and legal attestations remain with registered professionals.",
      });

    case "professional-technical-consulting":
      return renderVisualStageFlowWidget({
        kicker: "Technical Evaluation Workflow",
        title: "Structured Scientific & Technical Project Review Cycle",
        subtitle: "Step-by-step research, technical feasibility, vendor evaluation, and supervision stages.",
        simpleExplain: "Turns complex specialist projects into clear technical checkpoints managers can track easily.",
        variant: "industrial",
        nodes: [
          { code: "01 SCOPE", title: "Technical Brief", tag: "Parameters", detail: "Document performance targets, engineering assumptions, and site constraints objectively.", outcome: "Clear baseline specification" },
          { code: "02 RESEARCH", title: "Scientific Analysis", tag: "Evidence", detail: "Evaluate alternate methodologies, equipment tolerances, and specialist research studies.", outcome: "Fact-based option ranking" },
          { code: "03 REVIEW", title: "Specialist Supervision", tag: "Oversight", detail: "Track project schedules, QA inspection checklists, and documentation deliverables.", outcome: "Reduced technical variance" },
          { code: "04 HANDOVER", title: "Operational Transfer", tag: "Readiness", detail: "Compile final technical records and brief in-house operations teams cleanly.", outcome: "Smooth commissioning" },
        ],
        note: "Technical advisory and supervision scope only; statutory certifications are handled by accredited bodies.",
      });

    case "agriculture-ecommerce-consulting":
      return renderCurveGraphWidget({
        kicker: "Digital Agribusiness Conversion Curve",
        title: "Farm-to-Buyer Digital Commerce & AI Optimisation Path",
        subtitle: "See how agricultural producers and online sellers progress from manual sales to AI-backed retention.",
        simpleExplain: "Shows how bringing farm or commercial inventory online with clean UX steadily boosts buyer reach.",
        points: [
          { label: "Catalog Structure", short: "01 Online", badge: "Foundation", value: 30, detail: "Digitise product grading, pack sizes, and regional pricing clarity." },
          { label: "E-Com Storefront", short: "02 Store", badge: "Access", value: 58, detail: "Launch mobile-first ordering workflows with transparent dispatch updates." },
          { label: "Digital Marketing", short: "03 Outreach", badge: "Demand", value: 78, detail: "Target wholesale and retail buyer segments with measurable campaign funnels." },
          { label: "AI & Traceability", short: "04 Scale", badge: "Retention", value: 94, detail: "Use AI demand forecasting and blockchain batch tracking for repeat orders." },
        ],
        note: "Illustrative digital transformation sequence tailored for agribusiness and e-commerce clients.",
      });

    case "finance-related-advisory":
      return renderDonutGraphWidget({
        kicker: "Commercial Finance Structuring Mix",
        title: "Four Pillars of Corporate Finance Preparation & Advisory",
        subtitle: "Click any ring segment to distinguish business planning from regulated lending or investment products.",
        simpleExplain: "We help prepare cleaner budgets, financial models, and project documentation — while respecting banking/SEBI boundaries.",
        centerTitle: "FINANCE",
        centerSub: "ADVISORY SCOPE",
        segments: [
          { label: "Cashflow & Budgeting", weight: 32, color: "#027a15", detail: "Monthly working-capital forecasting, cost controls, and break-even visibility for promoters." },
          { label: "Feasibility Modelling", weight: 28, color: "#1b9c85", detail: "Structured capital expenditure schedules and scenario comparisons for expansion plans." },
          { label: "Commercial Facilitation", weight: 24, color: "#9a7102", detail: "Organising documentation packages cleanly so management can engage financial institutions." },
          { label: "Regulatory Boundaries", weight: 16, color: "#475569", detail: "Strict separation between business finance consulting and activities needing RBI/SEBI authorisation." },
        ],
        note: "General corporate finance consulting only; not a regulated bank, broker, or investment advisor.",
      });

    case "corporate-business-development":
      return renderCurveGraphWidget({
        kicker: "Market Expansion Velocity",
        title: "Structured B2B Partnership & Territory Expansion Curve",
        subtitle: "Visualising how disciplined opportunity screening builds durable commercial channels.",
        simpleExplain: "Grows sales partnerships safely — qualifying markets before committing expensive capital.",
        points: [
          { label: "Market Mapping", short: "01 Screen", badge: "Target", value: 25, detail: "Identify high-fit regional territories, industry buyers, and channel gaps." },
          { label: "Partner Alignment", short: "02 Connect", badge: "Outreach", value: 54, detail: "Structure distributor pitches, commercial terms, and B2B introduction decks." },
          { label: "Joint Execution", short: "03 Pilot", badge: "Traction", value: 79, detail: "Coordinate trial commercial orders and cross-division capability bundling." },
          { label: "Channel Maturity", short: "04 Scale", badge: "Compounding", value: 92, detail: "Convert initial contracts into predictable multi-quarter account pipelines." },
        ],
        note: "Conceptual commercial expansion roadmap.",
      });

    /* DIVISION 02: MARITIME (Blueprint + Supervision Charts) */
    case "ship-design":
    case "maritime-industry-oem-facilitation":
      return renderMaritimeBlueprintWidget({
        title: sub.slug === "ship-design"
          ? "Naval Architecture, Hull Form & Stability Blueprint"
          : "Foreign OEM Coordination & Make-in-India Marine Localisation Map",
        subtitle: "Interactive ship architecture zones illustrating how Scavex bridges naval research, equipment OEMs, and Indian maritime rules.",
        zones: [
          { label: "Hydrodynamics & Lines Plan", detail: "Hull efficiency studies, displacement estimates, and resistance concepts aligned to vessel mission." },
          { label: "Propulsion & Foreign OEMs", detail: "Integrating marine engines, thrusters, and deck machinery from global OEMs cleanly into Indian vessels." },
          { label: "Make-in-India Indigenisation", detail: "Structuring local marine component partnerships, vendor validation, and statutory approval roadmaps." },
          { label: "Stability & Rule Books", detail: "Initial general arrangement packages aligned to recognised international maritime standards." },
        ],
        note: "Engineering advisory and facilitation scope; statutory approvals rest with flag administrations and recognised class societies.",
      });

    case "ship-construction-supervision":
    case "classification-society-coordination":
      return renderBarGraphWidget({
        kicker: "Shipyard & Class Verification Milestones",
        title: sub.slug === "ship-construction-supervision"
          ? "Vessel Construction Milestone & Owner Supervision Weightings"
          : "IRS & DNV Technical Documentation & Survey Coordination Stages",
        subtitle: "Key verification stages protecting shipowners across fabrication, welding, outfitting, and classification sign-off.",
        simpleExplain: "Independent eyes on the shipyard floor ensure your ship is built safely to approved drawings before handover.",
        bars: [
          { label: "Plan Approval", badge: "Design", value: 88, color: "#0369a1", detail: "Submitting drawings to IRS / DNV and resolving surveyor technical review comments promptly." },
          { label: "Hull Steelwork", badge: "Build", value: 94, color: "#0284c7", detail: "Monitoring plate fit-up, NDT weld checks, block alignment, and coating inspections." },
          { label: "Machinery Fit", badge: "Systems", value: 85, color: "#0e7490", detail: "Verifying piping alignment, main engine mounting, electrical looms, and safety gear." },
          { label: "Sea Trials", badge: "Sign-Off", value: 96, color: "#027a15", detail: "Witnessing inclining tests, speed runs, endurance checks, and final punch-list closure." },
        ],
        note: "Technical owner representation and class liaison; classification certificates are issued solely by IRS, DNV, or applicable bodies.",
      });

    /* DIVISION 03: CINEMA & MEDIA */
    case "film-production":
    case "creative-script-content-production":
    case "theatre-multiplex-management":
    case "entertainment-event-management":
      return renderVisualStageFlowWidget({
        kicker: "Cinema & Audience Execution Pipeline",
        title: `${sub.title}: Studio-to-Audience Coordination`,
        subtitle: "Interactive stage guide showing creative development, schedule controls, and live exhibition readiness.",
        simpleExplain: "Turns creative vision into an organised production, theatre schedule, or live audience showcase.",
        variant: "cinema",
        nodes: [
          { code: "01 CONCEPT", title: "Narrative & Brief", tag: "Creative Core", detail: `Clarify audience profile, thematic arc, and commercial positioning around ${sub.shortTitle || sub.title}.`, outcome: "Aligned creative vision" },
          { code: "02 DEVELOP", title: "Scheduling & Script", tag: "Blueprinting", detail: "Lock budgets, screenplay beats, technical riders, or auditorium calendars cleanly.", outcome: "Predictable execution plan" },
          { code: "03 PRODUCE", title: "Production & Craft", tag: "On-Floor", detail: "Coordinate crews, equipment, editing workflows, sound design, or stage production.", outcome: "High-finish delivery" },
          { code: "04 SHOWCASE", title: "Distribution & Crowd", tag: "Release", detail: "Execute theatrical runs, multiplex hospitality standards, or corporate/public events.", outcome: "Strong audience connect" },
        ],
        note: "Commercial media production and operations scope under Scavex Ventures India Private Limited.",
      });

    /* DIVISION 04: ASTROLOGY & SPIRITUALITY (Custom Directional Compass on Vasthu, Celestial Flow elsewhere!) */
    case "vasthu-shastra-guidance":
      return renderVisualStageFlowWidget({
        kicker: "Eight-Direction Vasthu Spatial Guide",
        title: "Interactive Directional Alignment Principles in Traditional Vasthu",
        subtitle: "Explore key directional considerations for homes, offices, and industrial premises in plain language.",
        simpleExplain: "Vasthu studies sunlight, airflow, entrance placement, and traditional zoning to create peaceful spaces.",
        variant: "cultural",
        nodes: [
          { code: "NE · ISHANYA", title: "North-East Light & Entry", tag: "Clarity & Water", detail: "Traditionally valued for morning sunlight, open space, and calm reception or water zones.", outcome: "Open, bright spatial welcome" },
          { code: "SE · AGNEYA", title: "South-East Energy Zone", tag: "Kitchen & Power", detail: "Aligned traditionally with thermal utilities, electrical bays, or kitchen facilities.", outcome: "Practical functional zoning" },
          { code: "SW · NAIRUTYA", title: "South-West Stability", tag: "Leadership & Mass", detail: "Typically suited for primary executive rooms, structural anchoring, and quiet stability.", outcome: "Grounded layout balance" },
          { code: "NW · VAYAVYA", title: "North-West Movement", tag: "Airflow & Guests", detail: "Associated with ventilation, visitor quarters, and dispatch or movement corridors.", outcome: "Balanced circulation" },
        ],
        note: "Traditional cultural guidance complementing structural architecture and building safety rules.",
      });

    case "vedic-astrology":
    case "spiritual-counselling-rituals":
    case "spiritual-products-gemstones":
    case "spiritual-tourism-pilgrimage":
    case "josiyar-in-platform":
      return renderVisualStageFlowWidget({
        kicker: sub.slug === "spiritual-tourism-pilgrimage" ? "Land · Sea · Air Pilgrimage Coordinator" : "Authentic Cultural & Consultation Care",
        title: `How ${sub.shortTitle || sub.title} Works in Plain Words`,
        subtitle: "A respectful, organised journey from initial request to authentic guidance or ritual arrangements.",
        simpleExplain: "Combines traditional authenticity with polite corporate scheduling, transparent pricing, and clean follow-up.",
        variant: "cultural",
        nodes: [
          { code: "01 INQUIRE", title: "Share Your Need", tag: "Personal / Family", detail: sub.whatItMeans, outcome: "Respectful context review" },
          { code: "02 ALIGN", title: "Traditional Preparation", tag: "Authenticity", detail: sub.whatScavexOffers, outcome: "Verified cultural method" },
          { code: "03 EXPERIENCE", title: "Guided Session / Trip", tag: "Execution", detail: "Undertake consultations (via Josiyar.in or in person), ceremonies, gemstone selection, or pilgrimage itineraries.", outcome: "Peaceful, seamless experience" },
          { code: "04 SUPPORT", title: "Follow-Through", tag: "Continuity", detail: "Ongoing guidance, spiritual wellness resources, and accessible customer coordination.", outcome: "Long-term trust" },
        ],
        note: "Grounded in traditional Indian cultural practices; Josiyar.in operates transparently at https://josiyar.in/.",
      });

    /* DIVISION 05: POLITICAL & PUBLIC AFFAIRS */
    case "political-consulting-campaigns":
    case "corporate-lobbying-public-affairs":
      return renderBarGraphWidget({
        kicker: "Public Affairs & Campaign Analytics Weighting",
        title: sub.slug === "political-consulting-campaigns"
          ? "Modern Election Campaign & Communication Pillar Mix"
          : "Corporate Policy Advocacy & Legislative Mapping Effort",
        subtitle: "Balanced allocation across research, voter/stakeholder analysis, narrative messaging, and lawful coordination.",
        simpleExplain: "Successful public communication relies on listening deeply to data before crafting clear messages.",
        bars: [
          { label: "Field Research", badge: "92%", value: 92, color: "#1e40af", detail: "Demographic profiling, public issue listening, and constituency sentiment analysis." },
          { label: "Strategy & Risk", badge: "86%", value: 86, color: "#1d4ed8", detail: "Policy risk assessment, legislative landscape mapping, and structured response planning." },
          { label: "Speech & PR", badge: "84%", value: 84, color: "#2563eb", detail: "Credible speechcraft, stage oration prep, press briefings, and transparent stakeholder messaging." },
          { label: "Compliance", badge: "100%", value: 100, color: "#027a15", detail: "Mandatory alignment with Election Commission codes, anti-bribery statutes, and lobbying disclosure rules." },
        ],
        note: "Strictly lawful, non-partisan research and advisory; zero improper access or inducement implied.",
      });

    /* DIVISION 06: INDUSTRIAL TRADE */
    case "industrial-machinery-lubricants":
    case "food-beverage-trading":
    case "metals-electronic-products":
    case "textile-industry-machinery":
    case "printing-publishing-materials":
    case "medical-equipment-surgical-pharma":
      return renderVisualStageFlowWidget({
        kicker: "B2B Trade & Compliance Workflow",
        title: `${sub.title}: From Factory Spec to Commercial Delivery`,
        subtitle: "Trace how Scavex handles sourcing, quality documentation, licensing checks, and wholesale supply.",
        simpleExplain: "Removes buyer guesswork with structured specification matching, compliance verification, and reliable trade coordination.",
        variant: "industrial",
        nodes: [
          { code: "01 SPECIFY", title: "Technical Matching", tag: "Buyer Specs", detail: sub.whatItMeans, outcome: "Exact grade & spec clarity" },
          { code: "02 VERIFY", title: "Licence & Quality Check", tag: "Due Diligence", detail: sub.disclaimer || "Batch documentation, material grade sheets, and commercial compliance alignment.", outcome: "Audit-ready sourcing" },
          { code: "03 PROCURE", title: "Import / Domestic Trade", tag: "Fulfilment", detail: sub.whatScavexOffers, outcome: "Reliable B2B supply" },
          { code: "04 SUSTAIN", title: "Spares & Reorder Sync", tag: "Continuity", detail: "Scheduled replenishment across industrial consumables, raw materials, and spares.", outcome: "Zero production stall" },
        ],
        note: sub.disclaimer || "Commercial B2B trading strictly governed by Indian trade and quality regulations.",
      });

    /* DIVISION 07: TECHNOLOGY & FINANCE */
    case "digital-business-ai-solutions":
      return renderCurveGraphWidget({
        kicker: "AI & Digital Efficiency Adoption Curve",
        title: "Measured Impact Stages Across Digital & AI Business Solutions",
        subtitle: "See how businesses transition cleanly from legacy spreadsheets to AI-assisted customer experiences.",
        simpleExplain: "Adopting AI step-by-step cuts manual workload without disrupting your existing staff.",
        points: [
          { label: "Workflow Audit", short: "01 Map", badge: "Clarity", value: 28, detail: "Trace slow manual approvals, support queues, and scattered business spreadsheets." },
          { label: "Cloud & Web Core", short: "02 Digitize", badge: "Unified", value: 55, detail: "Consolidate customer touchpoints, CRM data, and online storefronts cleanly." },
          { label: "AI Assist & Automation", short: "03 Automate", badge: "Smart Ops", value: 82, detail: "Integrate AI assistants, smart routing, and marketing automation safely." },
          { label: "Predictive Scale", short: "04 Optimise", badge: "Resilient", value: 95, detail: "Continuously refine customer retention and cost-to-serve through analytics." },
        ],
        note: "Illustrative digital adoption pathway; tailored per client software architecture.",
      });

    case "blockchain-crypto-technology":
      return renderVisualStageFlowWidget({
        kicker: "Ledger Architecture & Statutory Gate",
        title: "Enterprise Blockchain & Virtual Digital Asset Tech Flow",
        subtitle: "Structured separation between distributed ledger engineering and Indian regulatory VDA compliance gates.",
        simpleExplain: "Focuses on secure blockchain software engineering while respecting strict KYC, AML, and VDA regulations.",
        variant: "tech",
        nodes: [
          { code: "LAYER 01", title: "Protocol & Smart Contracts", tag: "Engineering", detail: "Token architecture, immutable audit trails, and enterprise supply-chain consensus rules.", outcome: "Tamper-evident workflows" },
          { code: "LAYER 02", title: "Wallet & Interface UX", tag: "Key Security", detail: "Accessible web/mobile wallet software modules, key recovery flows, and role permissions.", outcome: "User-friendly custody UI" },
          { code: "LAYER 03", title: "Exchange Tech Modules", tag: "Infrastructure", detail: "Order-book matching engines and settlement APIs (technology engineering separated from operation).", outcome: "Scalable tech stack" },
          { code: "GATE 04", title: "KYC / AML & Tax Compliance", tag: "Statutory Boundary", detail: "Mandatory FIU-IND registration verification, identity screening, and VDA tax accounting hooks.", outcome: "Compliance-first posture" },
        ],
        note: "Technology development overview only; zero unlicensed exchange operation or investment yield advertised.",
      });

    case "financial-consulting-facilitation":
      return renderDonutGraphWidget({
        kicker: "Financial Consulting Focus Split",
        title: "Commercial Financial Consulting & Allied Support Areas",
        subtitle: "Visualising core commercial advisory activities clearly separated from regulated banking.",
        simpleExplain: "Helps enterprises organise project viability reports, cashflow controls, and financial clarity.",
        centerTitle: "ADVISORY",
        centerSub: "COMMERCIAL FOCUS",
        segments: [
          { label: "Viability & Structuring", weight: 34, color: "#0e7490", detail: "Structuring commercial financial narratives, expansion budgets, and payback logic." },
          { label: "Institutional Prep", weight: 28, color: "#027a15", detail: "Preparing clean information packs before approaching authorised lenders or investors." },
          { label: "Cost & Margin Review", weight: 22, color: "#9a7102", detail: "Identifying working-capital leaks and supplier-credit optimisation opportunities." },
          { label: "Compliance Clarity", weight: 16, color: "#475569", detail: "Explicitly distinguishing business advisory from RBI/SEBI regulated transactions." },
        ],
        note: "Business financial consulting only; subject to applicable laws and statutory approvals.",
      });

    /* DIVISION 08: AGRICULTURE */
    case "agricultural-soil-productivity":
    case "animal-husbandry-cattle-feed":
      return renderDonutGraphWidget({
        kicker: sub.slug === "agricultural-soil-productivity" ? "Balanced Soil & Crop Care Mix" : "Balanced Livestock Nutrition Mix",
        title: sub.slug === "agricultural-soil-productivity"
          ? "Four Inputs Driving Soil Health & Farm Productivity"
          : "Essential Nutritional Pillars in Compound Cattle Feed",
        subtitle: "Click any component to inspect how Scavex supports resilient farms and healthy herds.",
        simpleExplain: sub.slug === "agricultural-soil-productivity"
          ? "Balanced soil conditioning, organic catalysts, and modern farm tools help crops thrive cleanly."
          : "Scientifically balanced cattle rations keep dairy herds healthy without nutritional gaps.",
        centerTitle: sub.slug === "agricultural-soil-productivity" ? "SOIL CARE" : "NUTRITION",
        centerSub: "INTEGRATED MIX",
        segments: sub.slug === "agricultural-soil-productivity"
          ? [
              { label: "Soil Saturation", weight: 30, color: "#15803d", detail: "Conditioners that improve moisture retention and aeration across stressed agricultural soils." },
              { label: "Nutritional Fertilisers", weight: 28, color: "#027a15", detail: "Balanced macro and micronutrient crop feeding schedules tailored to growth stages." },
              { label: "Organic Catalysts", weight: 24, color: "#1b9c85", detail: "Microbial and organic farming enhancers supporting long-term root health." },
              { label: "Farm Machinery", weight: 18, color: "#9a7102", detail: "Practical sowing, tilling, and organic application implements reducing manual drudgery." },
            ]
          : [
              { label: "Balanced Energy", weight: 32, color: "#15803d", detail: "Digestible grains and cereal energy sources sustaining daily dairy cattle output." },
              { label: "Crude Protein", weight: 28, color: "#027a15", detail: "High-quality oilseed meals supporting body condition and growth." },
              { label: "Bypass Minerals", weight: 22, color: "#1b9c85", detail: "Chelated vitamins and essential trace minerals supporting herd vitality." },
              { label: "Dry Matter Fiber", weight: 18, color: "#9a7102", detail: "Optimal roughage balance promoting healthy rumen digestion." },
            ],
        note: "Illustrative agricultural formulation balance; specific crop/herd rations should match local soil or veterinary guidance.",
      });

    /* DIVISION 09: INFRASTRUCTURE & MINING */
    case "building-construction-real-estate":
      return renderBarGraphWidget({
        kicker: "Civil Project Coordination Matrix",
        title: "Lifecycle Emphasis Across Real Estate & Construction Execution",
        subtitle: "Visualising engineering discipline across pre-construction, structural shell, utilities, and handover.",
        simpleExplain: "Shows where careful early planning saves weeks of site delays later.",
        bars: [
          { label: "Site & Design", badge: "Phase 01", value: 84, color: "#9a3412", detail: "Land surveys, architectural coordination, municipal plan submissions, and BOQ structuring." },
          { label: "RCC Structure", badge: "Phase 02", value: 94, color: "#b45309", detail: "Foundation engineering, steel & concrete QA controls, and structural milestone monitoring." },
          { label: "MEP & Finishes", badge: "Phase 03", value: 86, color: "#027a15", detail: "Electrical, plumbing, HVAC, facade glazing, and interior execution coordination." },
          { label: "Handover QA", badge: "Phase 04", value: 90, color: "#0e7490", detail: "Snag rectification, as-built drawings, and compliant occupancy handover." },
        ],
        note: "Conceptual construction planning breakdown; regulated by RERA and local municipal approvals.",
      });

    case "canals-water-management":
    case "mining-mineral-resources":
      return renderCurveGraphWidget({
        kicker: sub.slug === "canals-water-management" ? "Hydraulic Efficiency Flow Curve" : "Statutory Mining Readiness Progression",
        title: sub.slug === "canals-water-management"
          ? "Canal Lining & Smart Water Management Efficiency Progression"
          : "Compliant Mineral Extraction & Processing Sequence",
        subtitle: "Explore the engineered progression from baseline terrain study to sustainable operation.",
        simpleExplain: sub.slug === "canals-water-management"
          ? "Modern canal lining and smart valves conserve water across kilometres of farms and towns."
          : "Responsible mineral work starts with environmental and mining leases before equipment reaches site.",
        points: sub.slug === "canals-water-management"
          ? [
              { label: "Intake Survey", short: "01 Source", badge: "Flow Study", value: 30, detail: "Measure seasonal head levels, silt load, and basin topography cleanly." },
              { label: "Canal & Culvert Build", short: "02 Convey", badge: "Low Loss", value: 60, detail: "Construct lined canals, gates, and check dams cutting seepage." },
              { label: "Pumping & Metering", short: "03 Control", badge: "Precision", value: 84, detail: "Install regulated pumping stations, flow meters, and distribution manifolds." },
              { label: "Last-Mile Supply", short: "04 Reach", badge: "Conserved", value: 95, detail: "Deliver predictable irrigation or civic water across target tail-end zones." },
            ]
          : [
              { label: "Geological Survey", short: "01 Assay", badge: "Feasibility", value: 26, detail: "Conduct lawful mineral sampling and economic reserve feasibility." },
              { label: "Clearances & Lease", short: "02 Permit", badge: "Statutory", value: 58, detail: "Secure environmental clearances, mining leases, and safety plan approvals." },
              { label: "Excavation Ops", short: "03 Extract", badge: "Disciplined", value: 82, detail: "Controlled extraction, dust suppression, and haulage management." },
              { label: "Processing & Audit", short: "04 Grade", badge: "Dispatch", value: 94, detail: "Mineral sizing, quality grading, and statutory dispatch royalty logs." },
            ],
        note: sub.disclaimer || "All infrastructure and mineral activities remain subject to applicable statutory approvals.",
      });

    /* DIVISION 10, 11, 12 SUBCATEGORIES */
    case "industrial-waste-recycling":
      return renderDonutGraphWidget({
        kicker: "Multi-Stream Recovery Mix",
        title: "Material Recovery Channels Across Regulated Industrial Scrap",
        subtitle: "Interact with each stream to inspect responsible sorting, processing, and resource reuse pathways.",
        simpleExplain: "Separates valuable metals, electronics, chemicals, and aerospace scrap cleanly for compliant recycling.",
        centerTitle: "RECOVERY",
        centerSub: "5 CORE STREAMS",
        segments: [
          { label: "Metallic & Foundry Scrap", weight: 30, color: "#0f766e", detail: "Ferrous and non-ferrous scrap sorting and remelt supply coordination." },
          { label: "E-Waste & Components", weight: 25, color: "#0284c7", detail: "Dismantling electronics and reclaiming precious/base metals safely." },
          { label: "Factory Industrial Waste", weight: 20, color: "#03a61c", detail: "Industrial by-product segregation and secondary material diversion." },
          { label: "Chemical Residues", weight: 15, color: "#b45309", detail: "Permitted containment and authorised treatment coordination." },
          { label: "Satellite & Aerospace", weight: 10, color: "#475569", detail: "Specialised metallic/alloy component recovery under strict rules." },
        ],
        note: "Handled strictly in compliance with CPCB / SPCB rules and environmental authorisations.",
      });

    case "scavex-uplift-india-foundation":
      return renderVisualStageFlowWidget({
        kicker: "Non-Profit Community Facilitation Journey",
        title: "Entrepreneurship & Welfare Scheme Guidance Framework",
        subtitle: "See how Uplift India Foundation assists local communities clearly without claiming government sponsorship.",
        simpleExplain: "Helps individuals navigate real entrepreneurship skills and welfare scheme paperwork step-by-step.",
        variant: "social",
        nodes: [
          { code: "STEP 01", title: "Community Listening", tag: "Outreach", detail: "Engage rural youth, self-help groups, and micro-traders to understand real livelihood hurdles.", outcome: "Grassroots clarity" },
          { code: "STEP 02", title: "Skill & Business Prep", tag: "Mentoring", detail: "Run practical workshops on simple bookkeeping, product quality, and micro-enterprise setup.", outcome: "Self-reliance readiness" },
          { code: "STEP 03", title: "Scheme Education", tag: "Awareness", detail: "Explain criteria and documentation for State and Central government development schemes clearly.", outcome: "Informed applicants" },
          { code: "STEP 04", title: "Follow-Up Support", tag: "Continuity", detail: "Independent foundation monitoring separated strictly from commercial parent operations.", outcome: "Sustained community trust" },
        ],
        note: "Independent foundation initiative; scheme eligibility and sanctions rest exclusively with competent government authorities.",
      });

    case "sports-management-consulting":
    case "yoga-fitness-herbal-wellness":
    default:
      return renderDonutGraphWidget({
        kicker: sub.slug === "sports-management-consulting" ? "Team & Sports Performance Pillars" : "Holistic Daily Wellbeing Balance",
        title: sub.slug === "sports-management-consulting"
          ? "Balanced Focus Across Sports Operations & Corporate Team Building"
          : "Four Interconnected Elements of Yoga, Fitness & Herbal Wellness",
        subtitle: "Click any segment to explore how Scavex structures practical physical and team programmes.",
        simpleExplain: sub.slug === "sports-management-consulting"
          ? "Combines professional sports event logistics with energising corporate team-building sessions."
          : "Balances mindful yoga, active conditioning, workplace wellness, and traditional botanical products.",
        centerTitle: sub.slug === "sports-management-consulting" ? "TEAM SYNC" : "BALANCE",
        centerSub: "ACTIVE PROGRAMMES",
        segments: [
          { label: sub.slug === "sports-management-consulting" ? "Athlete & Event Mgmt" : "Guided Yoga Practice", weight: 30, color: "#0d9488", detail: sub.whatItMeans },
          { label: "Corporate Engagement", weight: 28, color: "#027a15", detail: "Structured offsite games, breathing breaks, and team cohesion exercises." },
          { label: "Coaching & Routines", weight: 24, color: "#1b9c85", detail: "Accessible fitness and stamina guidance led with progressive schedules." },
          { label: "Herbal / Recovery Care", weight: 18, color: "#9a7102", detail: sub.whatScavexOffers },
        ],
        note: "Lifestyle and performance advisory only; makes no medical or therapeutic cure claims.",
      });
  }
}
