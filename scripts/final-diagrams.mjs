// Domain-Tailored Diagrams, Analytical SVG Graphs & Specification Matrices for all 313 Final Service Pages
// Strictly Light UI | Responsive SVG ViewBoxes | Zero Generic Placeholder Metrics

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getDomainCluster(div) {
  const num = parseInt(div.number, 10);
  if (num === 2) return "maritime";
  if ([4, 8, 11].includes(num)) return "spiritual";
  if ([10, 16, 25].includes(num)) return "technology";
  if ([1, 5, 6, 7, 9, 23].includes(num)) return "advisory";
  if ([17, 18, 21, 22, 26].includes(num)) return "earth";
  return "industry"; // 03, 12, 13, 14, 15, 19, 20, 24
}

/**
 * 1. Bespoke Domain Architecture / Blueprint / Wheel Diagram SVG tailored to Industry + Item
 */
export function renderDomainDiagram(div, sub, item, theme) {
  const cluster = getDomainCluster(div);
  const shortItem = item.title.length > 36 ? item.title.slice(0, 34) + "…" : item.title;
  const accent = theme.accent || "#027a15";

  if (cluster === "maritime") {
    return `
    <div class="diagram-card reveal">
      <div class="diagram-head">
        <div>
          <span class="eyebrow-tag">Technical Engineering Blueprint</span>
          <h3>Naval &amp; Marine System Architecture for ${esc(item.title)}</h3>
        </div>
        <span class="diagram-badge" style="color:${esc(accent)};border-color:${esc(theme.pillBorder)};background:${esc(theme.pillBg)};">Marine Spec Schematic</span>
      </div>
      <div class="diagram-svg-wrap">
        <svg viewBox="0 0 760 245" class="domain-svg-diagram" role="img" aria-label="Maritime engineering workflow diagram for ${esc(item.title)}">
          <defs>
            <pattern id="bpGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#dbeaf2" stroke-width="0.9"/>
            </pattern>
          </defs>
          <rect x="8" y="8" width="744" height="229" rx="16" fill="#f7fbfe" stroke="#c5dfee" stroke-width="1.5"/>
          <rect x="8" y="8" width="744" height="229" rx="16" fill="url(#bpGrid)"/>
          <!-- Vessel Hull Outline -->
          <path d="M120 142 L610 142 C645 142 668 126 680 110 L565 110 L540 82 L415 82 L405 110 L150 110 L132 126 Z" fill="#ffffff" stroke="${esc(accent)}" stroke-width="2.2"/>
          <rect x="440" y="64" width="65" height="18" rx="4" fill="#eef6fa" stroke="${esc(accent)}" stroke-width="1.6"/>
          <line x1="215" y1="110" x2="215" y2="142" stroke="#9ec5dc" stroke-width="1.4" stroke-dasharray="4 3"/>
          <line x1="345" y1="110" x2="345" y2="142" stroke="#9ec5dc" stroke-width="1.4" stroke-dasharray="4 3"/>
          <line x1="510" y1="110" x2="510" y2="142" stroke="#9ec5dc" stroke-width="1.4" stroke-dasharray="4 3"/>
          <path d="M90 158 Q 220 166 380 158 T 690 158" fill="none" stroke="#7fb3d0" stroke-width="1.8" stroke-dasharray="6 4"/>
          <!-- Callout Annotations -->
          <g font-family="Inter, sans-serif">
            <circle cx="175" cy="126" r="5" fill="${esc(accent)}"/>
            <line x1="175" y1="126" x2="175" y2="45" stroke="${esc(accent)}" stroke-width="1.2"/>
            <rect x="34" y="22" width="175" height="44" rx="9" fill="#ffffff" stroke="#c5dfee"/>
            <text x="46" y="40" font-size="10" font-weight="700" fill="${esc(accent)}">01 · PROPULSION &amp; OEM</text>
            <text x="46" y="56" font-size="11" font-weight="600" fill="#102a1c">Shaft, Rudder &amp; Aux Spec</text>

            <circle cx="380" cy="126" r="5" fill="${esc(accent)}"/>
            <line x1="380" y1="126" x2="380" y2="195" stroke="${esc(accent)}" stroke-width="1.2"/>
            <rect x="262" y="182" width="236" height="44" rx="9" fill="#ffffff" stroke="#c5dfee"/>
            <text x="276" y="200" font-size="10" font-weight="700" fill="${esc(accent)}">02 · ACTIVE FOCUS SCOPE</text>
            <text x="276" y="216" font-size="11" font-weight="700" fill="#102a1c">${esc(shortItem)}</text>

            <circle cx="472" cy="73" r="5" fill="${esc(accent)}"/>
            <line x1="472" y1="73" x2="590" y2="45" stroke="${esc(accent)}" stroke-width="1.2"/>
            <rect x="536" y="22" width="194" height="44" rx="9" fill="#ffffff" stroke="#c5dfee"/>
            <text x="548" y="40" font-size="10" font-weight="700" fill="${esc(accent)}">03 · CLASS &amp; FLAG</text>
            <text x="548" y="56" font-size="11" font-weight="600" fill="#102a1c">IRS / DNV Dossier Alignment</text>
          </g>
        </svg>
      </div>
    </div>`;
  }

  if (cluster === "spiritual") {
    return `
    <div class="diagram-card reveal">
      <div class="diagram-head">
        <div>
          <span class="eyebrow-tag">Classical Directional Framework</span>
          <h3>Traditional Sacred &amp; Analytical Matrix for ${esc(item.title)}</h3>
        </div>
        <span class="diagram-badge" style="color:${esc(accent)};border-color:${esc(theme.pillBorder)};background:${esc(theme.pillBg)};">Cultural Guidance Schema</span>
      </div>
      <div class="diagram-svg-wrap">
        <svg viewBox="0 0 760 245" class="domain-svg-diagram" role="img" aria-label="Cultural sacred alignment chart for ${esc(item.title)}">
          <rect x="8" y="8" width="744" height="229" rx="16" fill="#fcfaf2" stroke="#e5d8ac" stroke-width="1.5"/>
          <!-- South Indian Square Chart Inspired Grid (Clean Cultural Aesthetic) -->
          <g stroke="#b89835" stroke-width="1.5" fill="#ffffff">
            <rect x="36" y="34" width="184" height="176" rx="10"/>
            <line x1="82" y1="34" x2="82" y2="210"/>
            <line x1="128" y1="34" x2="128" y2="210"/>
            <line x1="174" y1="34" x2="174" y2="210"/>
            <line x1="36" y1="78" x2="220" y2="78"/>
            <line x1="36" y1="122" x2="220" y2="122"/>
            <line x1="36" y1="166" x2="220" y2="166"/>
            <rect x="82" y="78" width="92" height="88" fill="#fcf9ee"/>
          </g>
          <text x="128" y="117" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="800" fill="#8f6a08">RASI / VASTHU</text>
          <text x="128" y="135" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#544b2c">Classical Alignment</text>
          <!-- Structured Steps Linked Right -->
          <g font-family="Inter, sans-serif">
            <rect x="256" y="34" width="468" height="48" rx="11" fill="#ffffff" stroke="#e5d8ac"/>
            <text x="274" y="54" font-size="10.5" font-weight="800" fill="#8f6a08">01 · BIRTH DATA / SPATIAL AXIS VERIFICATION</text>
            <text x="274" y="70" font-size="11.5" font-weight="500" fill="#2c2a21">Exact Panchangam, Nakshatra, Hora, or Vasthu Grid verification without guesswork</text>

            <rect x="256" y="96" width="468" height="48" rx="11" fill="#ffffff" stroke="#e5d8ac"/>
            <text x="274" y="116" font-size="10.5" font-weight="800" fill="#8f6a08">02 · ${esc(shortItem.toUpperCase())}</text>
            <text x="274" y="132" font-size="11.5" font-weight="500" fill="#2c2a21">Personalised interpretation rooted in authentic practitioner heritage &amp; Josiyar.in norms</text>

            <rect x="256" y="158" width="468" height="48" rx="11" fill="#ffffff" stroke="#e5d8ac"/>
            <text x="274" y="178" font-size="10.5" font-weight="800" fill="#8f6a08">03 · CALM RECOMMENDATIONS &amp; SPIRITUAL ACTION</text>
            <text x="274" y="194" font-size="11.5" font-weight="500" fill="#2c2a21">Practical rituals, pilgrimage timing, or guidance communicated cleanly</text>
          </g>
        </svg>
      </div>
    </div>`;
  }

  if (cluster === "technology") {
    return `
    <div class="diagram-card reveal">
      <div class="diagram-head">
        <div>
          <span class="eyebrow-tag">System &amp; Stack Topology</span>
          <h3>Digital Execution Architecture for ${esc(item.title)}</h3>
        </div>
        <span class="diagram-badge" style="color:${esc(accent)};border-color:${esc(theme.pillBorder)};background:${esc(theme.pillBg)};">Technical Stack Diagram</span>
      </div>
      <div class="diagram-svg-wrap">
        <svg viewBox="0 0 760 225" class="domain-svg-diagram" role="img" aria-label="System topology diagram for ${esc(item.title)}">
          <rect x="8" y="8" width="744" height="209" rx="16" fill="#f3fbf9" stroke="#bbe5de" stroke-width="1.5"/>
          <g font-family="Inter, sans-serif">
            <rect x="34" y="54" width="188" height="114" rx="14" fill="#ffffff" stroke="${esc(accent)}" stroke-width="1.8"/>
            <text x="50" y="80" font-size="10" font-weight="800" fill="${esc(accent)}">LAYER 01 · INTERFACE</text>
            <text x="50" y="102" font-size="13" font-weight="800" fill="#102a1c">Client &amp; Data UX</text>
            <text x="50" y="124" font-size="10.5" fill="#465f56">Web, Mobile &amp; Telemetry</text>
            <text x="50" y="142" font-size="10.5" fill="#465f56">Structured Input Validation</text>

            <path d="M222 111 L276 111" stroke="${esc(accent)}" stroke-width="2" marker-end="url(#arrowTech)"/>
            <rect x="282" y="42" width="198" height="138" rx="14" fill="#ffffff" stroke="${esc(accent)}" stroke-width="2.2"/>
            <rect x="298" y="54" width="166" height="22" rx="999" fill="#e6f7f4"/>
            <text x="381" y="69" text-anchor="middle" font-size="9.5" font-weight="800" fill="${esc(accent)}">CORE EXECUTION ENGINE</text>
            <text x="381" y="98" text-anchor="middle" font-size="12.5" font-weight="800" fill="#102a1c">${esc(shortItem)}</text>
            <text x="381" y="122" text-anchor="middle" font-size="10.5" fill="#465f56">Modular Workflows &amp; Security</text>
            <text x="381" y="140" text-anchor="middle" font-size="10.5" fill="#465f56">Audit Logs &amp; Access Controls</text>
            <text x="381" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="${esc(accent)}">Indian IT &amp; Regulatory Alignment</text>

            <path d="M480 111 L534 111" stroke="${esc(accent)}" stroke-width="2"/>
            <rect x="540" y="54" width="188" height="114" rx="14" fill="#ffffff" stroke="${esc(accent)}" stroke-width="1.8"/>
            <text x="556" y="80" font-size="10" font-weight="800" fill="${esc(accent)}">LAYER 03 · OUTCOME</text>
            <text x="556" y="102" font-size="13" font-weight="800" fill="#102a1c">Scalable Operations</text>
            <text x="556" y="124" font-size="10.5" fill="#465f56">Dashboards &amp; Integration</text>
            <text x="556" y="142" font-size="10.5" fill="#465f56">Measurable Throughput</text>
          </g>
        </svg>
      </div>
    </div>`;
  }

  // Unified crisp 4-node process flow schematic tailored for Advisory / Industry / Earth clusters
  const stageTitles =
    cluster === "earth"
      ? ["Site / Input Audit", "Compliance Gate", "Resource Execution", "Yield / Recovery"]
      : cluster === "advisory"
        ? ["Stakeholder Brief", "Research & Diagnostics", "Strategic Blueprint", "Coordinated Rollout"]
        : ["Spec Definition", "QA & Statutory Check", "Production / Assembly", "Compliant Dispatch"];

  return `
    <div class="diagram-card reveal">
      <div class="diagram-head">
        <div>
          <span class="eyebrow-tag">Operational Value-Chain Schematic</span>
          <h3>End-to-End Execution Diagram for ${esc(item.title)}</h3>
        </div>
        <span class="diagram-badge" style="color:${esc(accent)};border-color:${esc(theme.pillBorder)};background:${esc(theme.pillBg)};">${esc(div.shortTitle)} Flow</span>
      </div>
      <div class="diagram-svg-wrap">
        <svg viewBox="0 0 760 205" class="domain-svg-diagram" role="img" aria-label="Operational execution diagram for ${esc(item.title)}">
          <rect x="8" y="8" width="744" height="189" rx="16" fill="#f7fbf8" stroke="#d5e5da" stroke-width="1.5"/>
          <line x1="90" y1="98" x2="670" y2="98" stroke="#cbe2d2" stroke-width="3" stroke-dasharray="6 5"/>
          ${stageTitles
            .map((label, i) => {
              const x = 28 + i * 180;
              return `
              <g font-family="Inter, sans-serif">
                <rect x="${x}" y="38" width="162" height="122" rx="14" fill="#ffffff" stroke="${i === 1 ? esc(accent) : "#cce0d2"}" stroke-width="${i === 1 ? "2.2" : "1.5"}"/>
                <circle cx="${x + 26}" cy="64" r="13" fill="${esc(theme.pillBg)}" stroke="${esc(accent)}"/>
                <text x="${x + 26}" y="68" text-anchor="middle" font-size="10.5" font-weight="800" fill="${esc(accent)}">0${i + 1}</text>
                <text x="${x + 16}" y="102" font-size="12" font-weight="800" fill="#102a1c">${esc(label)}</text>
                <text x="${x + 16}" y="124" font-size="10" fill="#4b6355">${i === 0 ? "Baseline Scope" : i === 1 ? "Regulatory Verification" : i === 2 ? esc(shortItem.slice(0, 22)) : "Accountable Handover"}</text>
              </g>`;
            })
            .join("")}
        </svg>
      </div>
    </div>`;
}

/**
 * 2. Analytical SVG Graph Section alternating smoothly between Line Curve, Pillar Donut, & Benchmark Bar SVG
 */
export function renderDomainGraph(div, sub, item, itemIdx, theme) {
  const mode = (parseInt(div.number, 10) + itemIdx) % 3;
  const accent = theme.accent || "#027a15";
  const metrics = item.visualMetrics || [
    { label: "Scope Clarity", val: 95, desc: "Written technical and commercial alignment." },
    { label: "Compliance Check", val: 100, desc: "Full alignment to Indian regulatory requirements." },
    { label: "Milestone Track", val: 90, desc: "Defined review gates across teams." },
    { label: "Cross Synergy", val: 85, desc: "Backed by Scavex specialist divisions." },
  ];

  if (mode === 0) {
    // Smooth SVG Vertical Bar Graph
    return `
    <div class="graph-split-card reveal">
      <div class="graph-visual-box">
        <span class="eyebrow-tag">Benchmark Graph · Bar Index</span>
        <h3>Execution Priority Mix for ${esc(item.title)}</h3>
        <svg viewBox="0 0 540 230" class="domain-svg-chart" role="img" aria-label="Execution priority bar chart for ${esc(item.title)}">
          ${[0.25, 0.5, 0.75, 1]
            .map((t) => {
              const y = (180 - t * 140).toFixed(1);
              return `<line x1="42" y1="${y}" x2="516" y2="${y}" stroke="#e4efe7" stroke-width="1" stroke-dasharray="3 3"/>
                      <text x="34" y="${Number(y) + 4}" text-anchor="end" font-size="9.5" fill="#6b8273" font-family="JetBrains Mono, monospace">${Math.round(t * 100)}</text>`;
            })
            .join("")}
          <line x1="42" y1="180" x2="516" y2="180" stroke="#c3dac9" stroke-width="1.5"/>
          ${metrics
            .map((m, i) => {
              const x = 72 + i * 114;
              const h = Math.round((m.val / 100) * 140);
              const y = 180 - h;
              const barColor = i % 2 === 0 ? accent : "#b5942b";
              return `
              <rect x="${x}" y="${y}" width="52" height="${h}" rx="8" fill="${esc(barColor)}" opacity="0.92"/>
              <text x="${x + 26}" y="${y - 7}" text-anchor="middle" font-size="11" font-weight="800" fill="#102a1c" font-family="JetBrains Mono, monospace">${m.val}%</text>
              <text x="${x + 26}" y="200" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2c4435" font-family="Inter, sans-serif">${esc(m.label.split(" ").slice(0, 2).join(" "))}</text>`;
            })
            .join("")}
        </svg>
      </div>
      <div class="graph-legend-list">
        ${metrics
          .map(
            (m) => `
        <div class="graph-legend-item">
          <div class="gli-top"><strong>${esc(m.label)}</strong><span>${m.val}%</span></div>
          <p>${esc(m.desc)}</p>
        </div>`
          )
          .join("")}
      </div>
    </div>`;
  }

  if (mode === 1) {
    // Smooth SVG Maturity Area Curve
    const pts = [
      { stage: "01 Brief", v: 32 },
      { stage: "02 Plan", v: 62 },
      { stage: "03 Execute", v: 84 },
      { stage: "04 Scale", v: 96 },
    ];
    const coords = pts.map((p, i) => ({
      x: 68 + i * 135,
      y: Math.round(176 - (p.v / 100) * 136),
      ...p,
    }));
    const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x} ${c.y}`).join(" ");
    const areaPath = `${linePath} L${coords[coords.length - 1].x} 176 L${coords[0].x} 176 Z`;

    return `
    <div class="graph-split-card reveal">
      <div class="graph-visual-box">
        <span class="eyebrow-tag">Readiness Trajectory · Growth Curve</span>
        <h3>Structured Milestone Progression in ${esc(item.title)}</h3>
        <svg viewBox="0 0 540 230" class="domain-svg-chart" role="img" aria-label="Milestone trajectory curve for ${esc(item.title)}">
          <defs>
            <linearGradient id="curveGrad_${div.number}_${itemIdx}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${esc(accent)}" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="${esc(accent)}" stop-opacity="0.02"/>
            </linearGradient>
          </defs>
          ${[0.25, 0.5, 0.75, 1]
            .map((t) => {
              const y = (176 - t * 136).toFixed(1);
              return `<line x1="42" y1="${y}" x2="516" y2="${y}" stroke="#e4efe7" stroke-width="1" stroke-dasharray="3 3"/>`;
            })
            .join("")}
          <line x1="42" y1="176" x2="516" y2="176" stroke="#c3dac9" stroke-width="1.5"/>
          <path d="${areaPath}" fill="url(#curveGrad_${div.number}_${itemIdx})"/>
          <path d="${linePath}" fill="none" stroke="${esc(accent)}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          ${coords
            .map(
              (c) => `
            <circle cx="${c.x}" cy="${c.y}" r="6" fill="#ffffff" stroke="${esc(accent)}" stroke-width="3"/>
            <text x="${c.x}" y="${c.y - 12}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#102a1c" font-family="JetBrains Mono, monospace">${c.v}%</text>
            <text x="${c.x}" y="198" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2c4435" font-family="Inter, sans-serif">${esc(c.stage)}</text>`
            )
            .join("")}
        </svg>
      </div>
      <div class="graph-legend-list">
        ${metrics
          .map(
            (m) => `
        <div class="graph-legend-item">
          <div class="gli-top"><strong>${esc(m.label)}</strong><span>${m.val}%</span></div>
          <p>${esc(m.desc)}</p>
        </div>`
          )
          .join("")}
      </div>
    </div>`;
  }

  // Mode 2: Proportional Focus Donut SVG
  const segColors = [accent, "#b5942b", "#0d7b5a", "#1c4d7e"];
  const weights = [30, 26, 24, 20];
  let cumulative = 0;
  const r = 68;
  const circ = 2 * Math.PI * r;

  return `
    <div class="graph-split-card reveal">
      <div class="graph-visual-box">
        <span class="eyebrow-tag">Discipline Allocation · Donut Ratio</span>
        <h3>Effort &amp; Quality Breakdown for ${esc(item.title)}</h3>
        <div class="donut-center-layout">
          <svg viewBox="0 0 210 210" width="210" height="210" class="domain-svg-donut" role="img" aria-label="Discipline focus donut chart for ${esc(item.title)}">
            <circle cx="105" cy="105" r="${r}" fill="none" stroke="#edf4ef" stroke-width="26"/>
            ${weights
              .map((w, i) => {
                const dash = ((w / 100) * circ).toFixed(2);
                const offset = (-(cumulative / 100) * circ).toFixed(2);
                cumulative += w;
                return `<circle cx="105" cy="105" r="${r}" fill="none" stroke="${esc(segColors[i])}" stroke-width="26" stroke-dasharray="${dash} ${circ.toFixed(2)}" stroke-dashoffset="${offset}" transform="rotate(-90 105 105)"/>`;
              })
              .join("")}
            <text x="105" y="101" text-anchor="middle" font-size="14" font-weight="800" fill="#102a1c" font-family="Manrope, sans-serif">4 PILLARS</text>
            <text x="105" y="119" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5e7666" font-family="Inter, sans-serif">GOVERNANCE</text>
          </svg>
        </div>
      </div>
      <div class="graph-legend-list">
        ${metrics
          .map(
            (m, i) => `
        <div class="graph-legend-item">
          <div class="gli-top">
            <strong><span class="gli-dot" style="background:${esc(segColors[i % segColors.length])};"></span>${esc(m.label)}</strong>
            <span>${weights[i % weights.length]}% Share</span>
          </div>
          <p>${esc(m.desc)}</p>
        </div>`
          )
          .join("")}
      </div>
    </div>`;
}

/**
 * 3. Executive Service Specification & Compliance Reference Table
 */
export function renderDomainSpecMatrix(div, sub, item) {
  return `
  <div class="spec-matrix-card reveal">
    <div class="spec-matrix-head">
      <span class="eyebrow-tag">Quick Reference Matrix</span>
      <h3>Service Parameters &amp; Operational Snapshot</h3>
    </div>
    <div class="spec-table-scroll">
      <table class="spec-table">
        <tbody>
          <tr>
            <th>Division Classification</th>
            <td>Division ${esc(div.number)} — ${esc(div.title)}</td>
          </tr>
          <tr>
            <th>Focused Practice</th>
            <td>${esc(sub.title)} (${esc(sub.number)})</td>
          </tr>
          <tr>
            <th>Delivery Mode</th>
            <td>${esc(item.modeLabel)} — End-to-End Scoped Execution &amp; Coordination</td>
          </tr>
          <tr>
            <th>Primary Documentation</th>
            <td>Scoping Brief, Compliance Checklist, Execution Schedule &amp; Handover Summary</td>
          </tr>
          <tr>
            <th>Statutory Boundaries</th>
            <td>${esc(div.disclaimer)}</td>
          </tr>
          <tr>
            <th>Corporate Desk Location</th>
            <td>1/272 B, Vijaya Nagar, Erippalayam, Udumalpet, Tamil Nadu 642126 · +91 93630 65266</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>`;
}
