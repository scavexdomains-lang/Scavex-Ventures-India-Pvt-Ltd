// Complete 4-Level Catalog Data for Scavex Ventures India Private Limited
// Level 1: 26 Customer-Facing Business Divisions
// Level 2: 116 Subcategories (/services/<division>/<subcategory>/index.html)
// Level 3: 313 Individual Detailed Service Pages (/services/<division>/<subcategory>/<item>.html)

export function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[()]/g, "")
    .replace(/\./g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const GROUP_LABELS = {
  advisory: "Consulting, Finance & Public Affairs",
  "maritime-infra": "Maritime, Real Estate & Environment",
  "media-spirituality": "Cinema, Spirituality & Wellness",
  "industrial-trade": "Manufacturing, Metals, Food & Textiles",
  "tech-agri": "Technology, Agri-Tech & Rural Systems",
};

const RAW_DIVISIONS = [
  {
    number: "01",
    title: "Professional, Scientific & Technical Services",
    shortTitle: "Professional & Technical",
    group: "advisory",
    icon: "compass",
    themeVariant: "consulting",
    image: "/assets/images/divisions/consulting.jpg",
    imageAlt: "Bright corporate conference environment representing professional and technical consultancy",
    heroConcept: "Research-Driven Clarity. Technical Precision. Measurable Execution.",
    summary:
      "Multi-disciplinary professional consultancy, applied scientific research, and structured engineering project management across commercial and industrial sectors.",
    intro:
      "Modern industrial and commercial ventures require sound technical judgement alongside commercial foresight. Division 01 delivers structured professional consulting, applied R&D advisory, engineering evaluation, and technical project governance tailored for growing Indian and international enterprises.",
    approachNote:
      "Combining mechanical and systems engineering heritage with commercial research discipline so decision-makers move forward on validated specifications and realistic budgets.",
    disclaimer:
      "Technical, scientific, and professional consultancy assignments follow client-defined scopes. Regulated engineering sign-offs or statutory certifications are coordinated strictly through qualified licensed practitioners where mandated.",
    imagesPool: [
      "/assets/images/divisions/consulting.jpg",
      "/assets/images/subcategories/sub-tech-consult.jpg",
      "/assets/images/subcategories/sub-mgmt.jpg",
      "/assets/images/about-corporate.jpg",
    ],
    subcategories: [
      {
        title: "Professional Consultancy",
        focus: "Cross-sector business, corporate technical, and industrial operational advisory.",
        image: "/assets/images/subcategories/sub-mgmt.jpg",
        items: ["Professional Consulting", "Corporate Technical Consultancy", "Industrial Consultancy"],
      },
      {
        title: "Scientific Services",
        focus: "Structured scientific investigation, applied testing coordination, and product R&D.",
        image: "/assets/images/subcategories/sub-tech-consult.jpg",
        items: ["Scientific Research", "Scientific Consultancy", "Research & Development"],
      },
      {
        title: "Technical Services",
        focus: "Engineering advisory, technical vendor supervision, and end-to-end project coordination.",
        image: "/assets/images/hero/infrastructure.jpg",
        items: [
          "Technical Consulting",
          "Engineering Consultancy",
          "Technical Project Management",
          "Technical Solutions",
        ],
      },
    ],
  },
  {
    number: "02",
    title: "Maritime, Shipbuilding & Marine Engineering",
    shortTitle: "Maritime & Shipbuilding",
    group: "maritime-infra",
    icon: "ship",
    themeVariant: "maritime",
    image: "/assets/images/divisions/maritime.jpg",
    imageAlt: "Commercial maritime vessel cruising through open ocean waters",
    heroConcept: "Naval Architecture Rigour. Shipyard Supervision. Classification Confidence.",
    summary:
      "Ship design, naval architecture research, construction supervision, owner representation, IRS/DNV coordination, and Make in India marine support.",
    intro:
      "Rooted directly in Founder Mr. P. SenthilBalaji's Mechanical Engineering and Naval Architecture training, ship design work at Vik-Sandvik (Wartsila), and Owner's Representative track record on Government of India research vessel Sindhu Sadhana (IMO 9608855).",
    approachNote:
      "We bridge vessel owners, shipyards, foreign marine OEMs, and recognised classification societies through transparent technical documentation and disciplined drydock/yard milestones.",
    disclaimer:
      "Scavex provides marine engineering consultancy, owner representation, technical supervision, and statutory coordination. Independent class certificates and statutory approvals are issued solely by competent maritime administrations and classification societies such as IRS and DNV.",
    imagesPool: [
      "/assets/images/divisions/maritime.jpg",
      "/assets/images/subcategories/sub-ship-design.jpg",
      "/assets/images/subcategories/sub-shipyard-build.jpg",
      "/assets/images/subcategories/sub-class-society.jpg",
      "/assets/images/subcategories/sub-marine-oem.jpg",
    ],
    subcategories: [
      {
        title: "Ship Design & Engineering",
        focus: "Hull concepts, marine systems integration, stability planning, and applied ship research.",
        image: "/assets/images/subcategories/sub-ship-design.jpg",
        items: ["Ship Design", "Marine Engineering", "Ship Research"],
      },
      {
        title: "Shipbuilding & Construction",
        focus: "Shipyard build planning, indigenous marine hardware development, and Make in India coordination.",
        image: "/assets/images/subcategories/sub-shipyard-build.jpg",
        items: ["Ship Construction", "Marine Product Development", "Make in India Marine Solutions"],
      },
      {
        title: "Marine Supervision",
        focus: "On-site shipyard supervision, sea trial observation, and independent Owner's Representative oversight.",
        image: "/assets/images/divisions/maritime.jpg",
        items: ["Ship Supervision", "Owner Representative Services"],
      },
      {
        title: "Classification & Compliance",
        focus: "Technical dossier alignment and survey coordination with IRS, DNV, and maritime authorities.",
        image: "/assets/images/subcategories/sub-class-society.jpg",
        items: [
          "Indian Register of Shipping (IRS)",
          "DNV Classification Services",
          "Marine Statutory Clearances",
          "Marine Regulatory Approvals",
        ],
      },
      {
        title: "Maritime Consultancy",
        focus: "Foreign marine OEM liaison, equipment sourcing coordination, and government port/marine liaison.",
        image: "/assets/images/subcategories/sub-marine-oem.jpg",
        items: ["Maritime Industry Consulting", "Foreign OEM Coordination", "Marine Government Liaison"],
      },
    ],
  },
  {
    number: "03",
    title: "Film, Cinema & Entertainment",
    shortTitle: "Film & Entertainment",
    group: "media-spirituality",
    icon: "film",
    themeVariant: "cinema",
    image: "/assets/images/divisions/cinema.jpg",
    imageAlt: "Modern cinema production set with studio lighting and cameras",
    heroConcept: "Compelling Scripts. Cinematic Production. Disciplined Exhibition.",
    summary:
      "Feature film production, script & screenplay development, theatrical distribution, multiplex operations, digital audio-visual content, and live events.",
    intro:
      "From original narrative conceptualization to post-production coordination and multi-screen exhibition management, Scavex operates across the complete creative and commercial value chain of Indian and regional cinema.",
    approachNote:
      "We pair creative storytellers with structured production budgeting, schedule control, rights administration, and venue operations.",
    disclaimer:
      "All public theatrical exhibitions, broadcast rights, music clearances, and venue operations are coordinated strictly in compliance with CBFC certification, state cinema regulations, and intellectual property statutes.",
    imagesPool: [
      "/assets/images/divisions/cinema.jpg",
      "/assets/images/subcategories/sub-film-prod.jpg",
      "/assets/images/subcategories/sub-script.jpg",
      "/assets/images/subcategories/sub-theatre.jpg",
      "/assets/images/subcategories/sub-events.jpg",
    ],
    subcategories: [
      {
        title: "Film Production",
        focus: "End-to-end motion picture budgeting, crew coordination, scheduling, and unit production.",
        image: "/assets/images/subcategories/sub-film-prod.jpg",
        items: ["Motion Picture Production", "Film Production", "Film Project Development"],
      },
      {
        title: "Film Development",
        focus: "Narrative ideation, dialogue crafting, structured screenplay blueprinting, and script doctoring.",
        image: "/assets/images/subcategories/sub-script.jpg",
        items: ["Story Development", "Script Writing", "Screenplay Development"],
      },
      {
        title: "Film Distribution & Exhibition",
        focus: "Territory release planning, print logistics, circuit negotiation, and theatrical screening.",
        image: "/assets/images/subcategories/sub-theatre.jpg",
        items: ["Film Distribution", "Film Exhibition"],
      },
      {
        title: "Cinema Infrastructure",
        focus: "Modern auditorium operations, projection upkeep, concession planning, and multiplex management.",
        image: "/assets/images/divisions/cinema.jpg",
        items: ["Cinema Operations", "Theatre Management", "Multiplex Management"],
      },
      {
        title: "Media & Content Production",
        focus: "Digital brand films, studio audio-visual shoots, episodic formats, and streaming-ready content.",
        image: "/assets/images/subcategories/sub-film-prod.jpg",
        items: ["Digital Content Creation", "Audio-Visual Production", "Entertainment Media Production"],
      },
      {
        title: "Events & Entertainment",
        focus: "Audio launches, media showcases, stage programming, and commercial live entertainment events.",
        image: "/assets/images/subcategories/sub-events.jpg",
        items: ["Media Event Management", "Entertainment Events"],
      },
    ],
  },
  {
    number: "04",
    title: "Astrology, Spirituality & Wellness",
    shortTitle: "Astrology & Spirituality",
    group: "media-spirituality",
    icon: "sparkles",
    themeVariant: "spirituality",
    image: "/assets/images/divisions/spirituality.jpg",
    imageAlt: "Traditional brass lamps and peaceful Indian spiritual sanctuary ambience",
    heroConcept: "Timeless Vedic Wisdom. Thoughtful Counsel. Sacred Craftsmanship.",
    summary:
      "Vedic astrology, numerology, palmistry, Vasthu Shastra, spiritual counselling, traditional poojas, and authentic spiritual products.",
    intro:
      "Informed by Founder Mr. P. SenthilBalaji's deeply respected proficiency in traditional Vedic astrology and personal advisory dating back to CRM Business Solution & Traders (2017), this division makes authentic Indian knowledge systems accessible with dignity and clarity.",
    approachNote:
      "Every horoscope analysis, Vasthu review, and ceremonial consultation is delivered with ethical transparency, cultural respect, and calm personal attention.",
    disclaimer:
      "Astrology, numerology, palmistry, Vasthu Shastra, and spiritual counsel reflect traditional cultural and philosophical advisory systems. They do not constitute medical, legal, psychological, or financial advice or guaranteed life outcomes.",
    imagesPool: [
      "/assets/images/divisions/spirituality.jpg",
      "/assets/images/subcategories/sub-astrology.jpg",
      "/assets/images/subcategories/sub-palmistry.jpg",
      "/assets/images/subcategories/sub-vastu.jpg",
      "/assets/images/subcategories/sub-rituals.jpg",
      "/assets/images/subcategories/sub-gemstones.jpg",
      "/assets/images/subcategories/sub-josiyar.jpg",
    ],
    subcategories: [
      {
        title: "Astrology",
        focus: "Traditional Vedic natal charts, birth horoscope calculation, and structured one-on-one consultations.",
        image: "/assets/images/subcategories/sub-astrology.jpg",
        items: ["Vedic Astrology", "Horoscope Generation", "Horoscope Consultation", "Astrology Consultancy"],
      },
      {
        title: "Numerology & Palmistry",
        focus: "Name-number harmony analysis and classical Hasta Samudrika palm reading.",
        image: "/assets/images/divisions/spirituality.jpg",
        items: ["Numerology", "Palmistry"],
      },
      {
        title: "Vasthu Services",
        focus: "Spatial alignment evaluations for homes, offices, industrial plants, and commercial sites.",
        image: "/assets/images/subcategories/sub-vastu.jpg",
        items: ["Vasthu Shastra", "Vasthu Consultation"],
      },
      {
        title: "Spiritual Guidance",
        focus: "Mindful spiritual counselling, inner clarity practices, and traditional Prashanam inquiry.",
        image: "/assets/images/subcategories/sub-astrology.jpg",
        items: ["Spiritual Counselling", "Spiritual Wellness", "Divination & Prashanam"],
      },
      {
        title: "Rituals & Ceremonies",
        focus: "Tradition-aligned poojas, grihapravesham, homams, and family spiritual ceremonies.",
        image: "/assets/images/subcategories/sub-rituals.jpg",
        items: ["Poojas", "Religious Rituals", "Spiritual Ceremonies"],
      },
      {
        title: "Spiritual Products",
        focus: "Ethically sourced gemstones, consecrated yantras, traditional talismans, and devotional items.",
        image: "/assets/images/subcategories/sub-gemstones.jpg",
        items: ["Gemstones", "Talismans", "Yantras", "Astrology-Related Products"],
      },
      {
        title: "Online & Offline Services",
        focus: "Digital video/phone appointments seamlessly paired with in-person consultation centres.",
        image: "/assets/images/subcategories/sub-josiyar.jpg",
        items: ["Online Astrology Services", "Offline Astrology Services"],
      },
    ],
  },
  {
    number: "05",
    title: "Political Consulting & Public Affairs",
    shortTitle: "Political & Public Affairs",
    group: "advisory",
    icon: "landmark",
    themeVariant: "political",
    image: "/assets/images/divisions/political.jpg",
    imageAlt: "Non-partisan civic parliament hall and formal public policy briefing setting",
    heroConcept: "Research-Led Strategy. Transparent Campaigns. Grounded Communication.",
    summary:
      "Non-partisan campaign architecture, voter outreach strategy, political risk analysis, speech writing, and public communication advisory.",
    intro:
      "Operating exclusively as an independent, law-abiding corporate advisory division, Scavex supports candidates, organisations, and civic leaders with empirical constituency research, structured election war-room workflows, and principled public messaging.",
    approachNote:
      "We maintain strict neutrality and zero party affiliation—evaluating electoral landscapes analytically and structuring ethical, lawful voter communication plans.",
    disclaimer:
      "Scavex Ventures India Pvt Ltd is a corporate entity, not a political party. All political consulting, campaign coordination, and public communication mandates are executed transparently in strict compliance with the Representation of the People Act, Election Commission of India guidelines, and applicable laws.",
    imagesPool: [
      "/assets/images/divisions/political.jpg",
      "/assets/images/subcategories/sub-public-affairs.jpg",
      "/assets/images/subcategories/sub-political-camp.jpg",
      "/assets/images/subcategories/sub-lobbying.jpg",
    ],
    subcategories: [
      {
        title: "Political Consultancy",
        focus: "Non-partisan institutional, party organisational, and candidate positioning advisory.",
        image: "/assets/images/divisions/political.jpg",
        items: ["Political Consulting", "Political Party Advisory", "Political Candidate Advisory"],
      },
      {
        title: "Election Management",
        focus: "Booth-level coordination frameworks, campaign scheduling, and civic outreach execution.",
        image: "/assets/images/subcategories/sub-political-camp.jpg",
        items: ["Election Campaign Management", "Campaign Strategy", "Voter Outreach"],
      },
      {
        title: "Political Strategy",
        focus: "Issue mapping, demographic trend assessment, political risk evaluation, and structural planning.",
        image: "/assets/images/subcategories/sub-lobbying.jpg",
        items: ["Political Strategy Development", "Political Risk Analysis", "Political Organisation Consulting"],
      },
      {
        title: "Public Relations & Communication",
        focus: "Media relations, policy positioning narratives, speech drafting, and stage oration coaching.",
        image: "/assets/images/subcategories/sub-political-camp.jpg",
        items: ["Political Public Relations", "Political Communication", "Speech Writing", "Stage Orating Services"],
      },
    ],
  },
  {
    number: "06",
    title: "Corporate Lobbying & Government Relations",
    shortTitle: "Lobbying & Govt Relations",
    group: "advisory",
    icon: "scale",
    themeVariant: "political",
    image: "/assets/images/subcategories/sub-lobbying.jpg",
    imageAlt: "Formal boardroom policy dossier and institutional stakeholder alignment",
    heroConcept: "Lawful Advocacy. Policy Intelligence. Constructive Public-Private Dialogue.",
    summary:
      "Transparent corporate interest representation, lawful government liaison, regulatory landscape briefings, and legislative policy research.",
    intro:
      "Businesses expanding into regulated infrastructure, maritime, manufacturing, or technology arenas require clear understanding of public policy frameworks and formal stakeholder channels.",
    approachNote:
      "We support enterprises through documented position papers, industry-association representations, regulatory consultation submissions, and lawful procedural coordination.",
    disclaimer:
      "All corporate representation, public affairs, and policy advocacy mandates strictly adhere to anti-corruption statutes, Prevention of Corruption Act compliance, statutory disclosure norms, and transparent lawful procedures. Scavex never engages in undisclosed or improper inducement.",
    imagesPool: [
      "/assets/images/subcategories/sub-lobbying.jpg",
      "/assets/images/subcategories/sub-public-affairs.jpg",
      "/assets/images/divisions/political.jpg",
      "/assets/images/divisions/consulting.jpg",
    ],
    subcategories: [
      {
        title: "Corporate Lobbying",
        focus: "Lawful industry-sector briefings and documented corporate interest representation.",
        image: "/assets/images/subcategories/sub-lobbying.jpg",
        items: ["Corporate Lobbying Services", "Corporate Interest Representation"],
      },
      {
        title: "Government Relations",
        focus: "Formal departmental coordination, inter-agency correspondence, and institutional liaison.",
        image: "/assets/images/divisions/political.jpg",
        items: ["Government Liaison", "Business-Government Relations", "Political Relations"],
      },
      {
        title: "Policy & Advocacy",
        focus: "Evidence-backed policy whitepapers, parliamentary landscape tracking, and legislative briefs.",
        image: "/assets/images/divisions/consulting.jpg",
        items: ["Policy Advocacy", "Corporate Advocacy", "Legislative Affairs", "Parliamentary Affairs"],
      },
    ],
  },
  {
    number: "07",
    title: "Finance & Financial Advisory",
    shortTitle: "Finance & Advisory",
    group: "advisory",
    icon: "chart",
    themeVariant: "consulting",
    image: "/assets/images/subcategories/sub-finance.jpg",
    imageAlt: "Modern corporate financial district representing structured financial advisory",
    heroConcept: "Sound Commercial Viability. Disciplined Capital Structure.",
    summary:
      "Corporate financial consulting, project feasibility advisory, working-capital structuring, and lawful financial facilitation support.",
    intro:
      "Growth-stage and established enterprises need realistic financial modelling, transparent cost structures, and practical coordination when preparing expansions or capital engagements.",
    approachNote:
      "We clarify unit economics, cash-flow timelines, and commercial documentation so promoters approach institutional counterparties with readiness.",
    disclaimer:
      "Scavex provides general corporate financial consulting and business facilitation. Regulated banking, NBFC lending, investment banking, or SEBI-registered securities advisory is undertaken strictly through licensed entities where statutory approvals apply.",
    imagesPool: [
      "/assets/images/subcategories/sub-finance.jpg",
      "/assets/images/subcategories/sub-fin-facilitation.jpg",
      "/assets/images/divisions/consulting.jpg",
    ],
    subcategories: [
      {
        title: "Financial Consultancy",
        focus: "Balance-sheet diagnostics, treasury discipline, and corporate financial planning.",
        image: "/assets/images/subcategories/sub-finance.jpg",
        items: ["Financial Consulting", "Corporate Financial Consulting", "Business Financial Consulting"],
      },
      {
        title: "Financial Advisory",
        focus: "Project feasibility models, capex evaluation, and commercial profitability structuring.",
        image: "/assets/images/subcategories/sub-fin-facilitation.jpg",
        items: ["Financial Advisory Services", "Financial Business Advisory"],
      },
      {
        title: "Financial Facilitation",
        focus: "Documentation readiness, bank/lender dossier support, and allied financial coordination.",
        image: "/assets/images/subcategories/sub-finance.jpg",
        items: ["Financial Facilitation", "Allied Financial Services"],
      },
    ],
  },
  {
    number: "08",
    title: "Josiyar.in – Astrology & Spiritual Platform",
    shortTitle: "Josiyar.in Platform",
    group: "media-spirituality",
    icon: "globe",
    themeVariant: "spirituality",
    image: "/assets/images/subcategories/sub-josiyar.jpg",
    imageAlt: "Sacred traditional lamp and digital consultation interface representing Josiyar.in",
    heroConcept: "Authentic Indian Astrology. Seamlessly Accessible Online.",
    summary:
      "Official digital astrology & spiritual ecosystem (https://josiyar.in/) delivering online horoscope services, consultations, and authentic spiritual products.",
    intro:
      "Operated as a dedicated brand and digital platform under Scavex Ventures India Private Limited, Josiyar.in brings verified traditional practitioners, structured digital horoscope tools, and curated spiritual artefacts together on web and mobile.",
    approachNote:
      "Modern convenience meets time-honoured Vedic accuracy—offering transparent appointment booking, digital report clarity, and authentic spiritual items.",
    disclaimer:
      "Josiyar.in is a commercial digital brand of Scavex Ventures India Private Limited. Consultations and products reflect traditional cultural guidance and are subject to applicable Indian digital commerce laws.",
    externalUrl: "https://josiyar.in/",
    imagesPool: [
      "/assets/images/subcategories/sub-josiyar.jpg",
      "/assets/images/subcategories/sub-astrology.jpg",
      "/assets/images/subcategories/sub-gemstones.jpg",
      "/assets/images/divisions/spirituality.jpg",
    ],
    subcategories: [
      {
        title: "Online Astrology",
        focus: "Instant online astrologer appointments and downloadable digital horoscope reports.",
        image: "/assets/images/subcategories/sub-josiyar.jpg",
        items: ["Online Astrology Consultation", "Digital Horoscope Services"],
      },
      {
        title: "Astrology Services",
        focus: "Platform-delivered Vedic natal readings, numerology, palmistry, and Vasthu guidance.",
        image: "/assets/images/subcategories/sub-astrology.jpg",
        items: ["Vedic Astrology", "Numerology", "Palmistry", "Vasthu Consultation"],
      },
      {
        title: "Spiritual Services",
        focus: "Guided spiritual counselling and calm inner-wellbeing sessions via Josiyar.in.",
        image: "/assets/images/divisions/spirituality.jpg",
        items: ["Spiritual Guidance", "Spiritual Wellness"],
      },
      {
        title: "Astrology Products",
        focus: "Verified gemstones, traditional yantras, and consecrated talismans curated online.",
        image: "/assets/images/subcategories/sub-gemstones.jpg",
        items: ["Gemstones", "Yantras", "Talismans"],
      },
    ],
  },
  {
    number: "09",
    title: "Corporate Management & Business Consultancy",
    shortTitle: "Corporate Management",
    group: "advisory",
    icon: "briefcase",
    themeVariant: "consulting",
    image: "/assets/images/about-corporate.jpg",
    imageAlt: "Executive corporate headquarters representing business and management consultancy",
    heroConcept: "Structured Governance. Market Positioning. Scalable Organisational Design.",
    summary:
      "Strategic management consulting, HR systems, market research, branding, tax advisory coordination, institutional support, and corporate supply.",
    intro:
      "Built for ambitious SMEs, mid-market firms, educational campuses, and public institutions seeking disciplined operating models, stronger market positioning, and accountable administrative processes.",
    approachNote:
      "From SOP redesign and HR frameworks to institutional procurement and brand architecture, we translate executive intent into daily operational clarity.",
    disclaimer:
      "Tax advisory, statutory audit, or specialised legal filings are coordinated strictly with qualified Chartered Accountants, advocates, and registered practitioners as required by Indian law.",
    imagesPool: [
      "/assets/images/about-corporate.jpg",
      "/assets/images/subcategories/sub-mgmt.jpg",
      "/assets/images/divisions/consulting.jpg",
      "/assets/images/hero/infrastructure.jpg",
    ],
    subcategories: [
      {
        title: "Business Consultancy",
        focus: "Commercial growth advisory, corporate restructuring guidance, and B2B opportunity origination.",
        image: "/assets/images/about-corporate.jpg",
        items: ["Business Consulting", "Corporate Consultancy", "Business Development"],
      },
      {
        title: "Management Consultancy",
        focus: "Management systems, organisational hierarchy design, and people-operations frameworks.",
        image: "/assets/images/subcategories/sub-mgmt.jpg",
        items: ["Management Consulting", "Organisational Development", "Human Resource Management"],
      },
      {
        title: "Business Strategy",
        focus: "Long-range commercial roadmaps and workflow bottleneck elimination.",
        image: "/assets/images/divisions/consulting.jpg",
        items: ["Strategic Planning", "Business Process Improvement"],
      },
      {
        title: "Market & Brand Consultancy",
        focus: "Primary customer research, competitive landscape studies, and coherent brand positioning.",
        image: "/assets/images/subcategories/sub-mgmt.jpg",
        items: ["Market Research", "Branding Consultancy"],
      },
      {
        title: "Financial & Tax Advisory",
        focus: "Commercial financial discipline alongside compliant tax-planning coordination.",
        image: "/assets/images/subcategories/sub-finance.jpg",
        items: ["Financial Advisory", "Tax Advisory"],
      },
      {
        title: "Institutional Consultancy",
        focus: "Governance, administrative systems, and growth advisory for schools, colleges, and public bodies.",
        image: "/assets/images/divisions/social.jpg",
        items: ["Educational Institution Consultancy", "Government Institution Consultancy"],
      },
      {
        title: "Corporate Supply",
        focus: "Streamlined vendor sourcing and office/institutional products & equipment provisioning.",
        image: "/assets/images/subcategories/sub-machinery.jpg",
        items: ["Products & Equipment Supply"],
      },
    ],
  },
  {
    number: "10",
    title: "Agriculture & E-Commerce Technology Consultancy",
    shortTitle: "Agri & E-Commerce Tech",
    group: "tech-agri",
    icon: "cpu",
    themeVariant: "technology",
    image: "/assets/images/subcategories/sub-ecom.jpg",
    imageAlt: "Modern agribusiness connected with digital commerce analytics and technology",
    heroConcept: "Smart Commerce. AI & Digital Enablement. Agri-Market Reach.",
    summary:
      "Agri-tech strategy, e-commerce scaling, AI business workflows, blockchain traceability, digital marketing, and revenue optimisation.",
    intro:
      "Bridging rural production strength with modern digital distribution—empowering agri-enterprises, consumer brands, and regional distributors to adopt AI, digital storefronts, and customer-centric optimisation.",
    approachNote:
      "Practical digital transformation without jargon: connecting field output, online storefronts, automated CRM workflows, and measurable unit economics.",
    disclaimer:
      "Digital, AI, and blockchain consultancy focuses on operational architecture and software integration; commercial projections depend on client execution and market conditions.",
    imagesPool: [
      "/assets/images/subcategories/sub-ecom.jpg",
      "/assets/images/subcategories/sub-ai-digital.jpg",
      "/assets/images/divisions/agriculture.jpg",
      "/assets/images/divisions/technology.jpg",
    ],
    subcategories: [
      {
        title: "Agricultural Consultancy",
        focus: "Agri-enterprise business models and precision farm technology adoption roadmaps.",
        image: "/assets/images/divisions/agriculture.jpg",
        items: ["Agricultural Business Consultancy", "Agricultural Technology Consulting"],
      },
      {
        title: "E-Commerce Consultancy",
        focus: "Direct-to-consumer & B2B portal architecture, catalogue strategy, and marketplace growth.",
        image: "/assets/images/subcategories/sub-ecom.jpg",
        items: ["E-Commerce Business Consulting", "E-Commerce Business Development"],
      },
      {
        title: "Advanced Technologies",
        focus: "Applied Artificial Intelligence workflows, distributed ledger traceability, and IT consulting.",
        image: "/assets/images/subcategories/sub-ai-digital.jpg",
        items: ["Artificial Intelligence Solutions", "Blockchain Solutions", "Digital Technology Consulting"],
      },
      {
        title: "Digital Marketing",
        focus: "Performance acquisition, organic search authority, and full-funnel digital brand growth.",
        image: "/assets/images/divisions/technology.jpg",
        items: ["Digital Marketing Services", "Digital Business Solutions"],
      },
      {
        title: "Business Optimisation",
        focus: "Conversion engineering, workflow automation, revenue lift, and customer retention design.",
        image: "/assets/images/subcategories/sub-ecom.jpg",
        items: [
          "Business Process Optimisation",
          "Revenue Optimisation",
          "Customer Experience Enhancement",
        ],
      },
    ],
  },
  {
    number: "11",
    title: "Religious Services & Spiritual Tourism",
    shortTitle: "Religious & Pilgrimage",
    group: "media-spirituality",
    icon: "compass",
    themeVariant: "spirituality",
    image: "/assets/images/subcategories/sub-pilgrimage.jpg",
    imageAlt: "Serene South Indian temple architecture welcoming devotional pilgrims",
    heroConcept: "Sacred Journeys. Reverent Operations. Seamless Pilgrimage Logistics.",
    summary:
      "Religious programme coordination, multimodal land/sea/air spiritual tours, spiritual discourses, and temple/institutional management consultancy.",
    intro:
      "Supporting devotees, trusts, religious institutions, and cultural organisations with end-to-end pilgrimage logistics, reverent event management, and administrative guidance for sacred spaces.",
    approachNote:
      "Combining disciplined travel coordination across land, sea, and air routes with deep respect for temple traditions and community heritage.",
    disclaimer:
      "Spiritual tours and institutional consultancy are operated strictly in coordination with licensed transport operators, hospitality providers, and registered religious trusts in accordance with local temple/endowment rules.",
    imagesPool: [
      "/assets/images/subcategories/sub-pilgrimage.jpg",
      "/assets/images/subcategories/sub-rituals.jpg",
      "/assets/images/subcategories/sub-vastu.jpg",
      "/assets/images/subcategories/sub-palmistry.jpg",
      "/assets/images/divisions/spirituality.jpg",
    ],
    subcategories: [
      {
        title: "Religious Services",
        focus: "Advisory and logistical stewardship for religious assemblies, festivals, and community ceremonies.",
        image: "/assets/images/subcategories/sub-rituals.jpg",
        items: ["Religious Consultancy", "Religious Programmes", "Religious Events"],
      },
      {
        title: "Spiritual Tourism",
        focus: "Curated sacred itineraries coordinated cleanly across maritime, surface, and aviation modes.",
        image: "/assets/images/subcategories/sub-pilgrimage.jpg",
        items: ["Sea-Based Spiritual Tours", "Land-Based Spiritual Tours", "Air-Based Spiritual Tours"],
      },
      {
        title: "Spiritual Programmes",
        focus: "Organised philosophical discourses, retreat seminars, and guided personal reflection.",
        image: "/assets/images/divisions/spirituality.jpg",
        items: ["Spiritual Discourses", "Spiritual Counselling"],
      },
      {
        title: "Religious Infrastructure",
        focus: "Operational administration, visitor flow planning, and governance consulting for shrines & trusts.",
        image: "/assets/images/subcategories/sub-pilgrimage.jpg",
        items: ["Places of Worship Management", "Religious Institution Consultancy"],
      },
      {
        title: "Spiritual Guidance",
        focus: "Muhurtha selection, calendar orientation, and horoscope counsel tied to sacred observances.",
        image: "/assets/images/subcategories/sub-astrology.jpg",
        items: ["Astrological Guidance", "Horoscope Guidance"],
      },
    ],
  },
  {
    number: "12",
    title: "Sports, Yoga & Wellness Management",
    shortTitle: "Sports, Yoga & Wellness",
    group: "media-spirituality",
    icon: "heart",
    themeVariant: "wellness",
    image: "/assets/images/divisions/sports.jpg",
    imageAlt: "Bright sunlit yoga studio and athletic performance training environment",
    heroConcept: "Active Vitality. Corporate Resilience. Natural Balance.",
    summary:
      "Sports management & consultancy, structured yoga programmes, athletic fitness coaching, corporate wellness, and herbal/natural wellness distribution.",
    intro:
      "Championing physical vitality, competitive sports administration, mindful yogic discipline, and workplace wellness across institutions, clubs, and corporate enterprises.",
    approachNote:
      "Structured programmes tailored to real organisational schedules—paired with responsible sourcing of natural and herbal lifestyle products.",
    disclaimer:
      "Sports training, yoga, corporate wellness, and herbal lifestyle items support general fitness and wellbeing only and are not presented as clinical medical treatments or disease cures.",
    imagesPool: [
      "/assets/images/divisions/sports.jpg",
      "/assets/images/subcategories/sub-cricket-sports.jpg",
      "/assets/images/subcategories/sub-herbal.jpg",
    ],
    subcategories: [
      {
        title: "Sports Management",
        focus: "Athlete representation frameworks, tournament operations, and grassroots sports development.",
        image: "/assets/images/subcategories/sub-cricket-sports.jpg",
        items: ["Sports Management Consultancy", "Sports Development"],
      },
      {
        title: "Yoga Services",
        focus: "Guided pranayama, classical asana modules, and institutional yoga programme design.",
        image: "/assets/images/divisions/sports.jpg",
        items: ["Yoga Consultancy", "Yoga Programmes"],
      },
      {
        title: "Fitness & Training",
        focus: "Custom conditioning regimens, personal strength coaching, and collaborative team-building retreats.",
        image: "/assets/images/subcategories/sub-cricket-sports.jpg",
        items: ["Personalised Training Programmes", "Fitness Coaching", "Team Building"],
      },
      {
        title: "Corporate Wellness",
        focus: "Ergonomic resilience workshops, preventive lifestyle habits, and employee wellbeing programmes.",
        image: "/assets/images/divisions/sports.jpg",
        items: ["Corporate Wellness Solutions", "Employee Wellness Programmes"],
      },
      {
        title: "Health & Wellness Products",
        focus: "Clean formulation sourcing and wholesale/retail distribution of herbal and natural wellness goods.",
        image: "/assets/images/subcategories/sub-herbal.jpg",
        items: [
          "Wellness Products",
          "Health Products",
          "Herbal Products",
          "Natural Products",
          "Wellness Product Distribution",
        ],
      },
    ],
  },
  {
    number: "13",
    title: "Industrial Products & Equipment",
    shortTitle: "Industrial Equipment",
    group: "industrial-trade",
    icon: "cog",
    themeVariant: "industrial",
    image: "/assets/images/divisions/industrial.jpg",
    imageAlt: "Clean precision manufacturing plant floor and modern industrial machinery",
    heroConcept: "Precision Machinery. Reliable Spares. Uninterrupted Plant Operations.",
    summary:
      "Industrial machinery, tools, spare parts, specialty lubricants, PPE safety systems, and full-cycle industrial manufacturing, import/export, and distribution.",
    intro:
      "Supplying factories, workshops, infrastructure contractors, and process industries with dependable capital equipment, MRO consumables, industrial safety hardware, and international supply-chain execution.",
    approachNote:
      "Technical specification matching combined with multi-vendor sourcing, quality inspection prior to dispatch, and timely domestic & cross-border logistics.",
    disclaimer:
      "Industrial machinery, pressure equipment, safety gear, and lubricants are supplied against applicable BIS, ISO, or manufacturer technical compliance standards.",
    imagesPool: [
      "/assets/images/divisions/industrial.jpg",
      "/assets/images/subcategories/sub-machinery.jpg",
      "/assets/images/subcategories/sub-spares.jpg",
      "/assets/images/subcategories/sub-ppe-lubricants.jpg",
      "/assets/images/subcategories/sub-cargo-port.jpg",
      "/assets/images/subcategories/sub-metals.jpg",
    ],
    subcategories: [
      {
        title: "Industrial Machinery",
        focus: "Capital production machinery, precision workshop tools, and factory utility systems.",
        image: "/assets/images/divisions/industrial.jpg",
        items: ["Industrial Machinery", "Industrial Tools", "Industrial Equipment"],
      },
      {
        title: "Industrial Components",
        focus: "OEM-compatible replacement spares, bearings, fasteners, and machine accessories.",
        image: "/assets/images/subcategories/sub-machinery.jpg",
        items: ["Industrial Spare Parts", "Industrial Accessories"],
      },
      {
        title: "Industrial Consumables",
        focus: "High-grade industrial lubricants, coolants, and recurring shop-floor maintenance supplies.",
        image: "/assets/images/subcategories/sub-machinery.jpg",
        items: ["Specialty Lubricants", "Industrial Consumable Products"],
      },
      {
        title: "Industrial Safety",
        focus: "Certified PPE kits, hazard mitigation hardware, and industrial operational support systems.",
        image: "/assets/images/divisions/industrial.jpg",
        items: ["Industrial Safety Equipment", "Industrial Support Systems"],
      },
      {
        title: "Industrial Trade",
        focus: "Cross-border sourcing, contract industrial production, B2B wholesale trading, and distribution.",
        image: "/assets/images/subcategories/sub-machinery.jpg",
        items: [
          "Industrial Import & Export",
          "Industrial Manufacturing",
          "Industrial Trading",
          "Industrial Distribution",
        ],
      },
    ],
  },
  {
    number: "14",
    title: "Food Processing & Beverage Industry",
    shortTitle: "Food & Beverages",
    group: "industrial-trade",
    icon: "utensils",
    themeVariant: "industrial",
    image: "/assets/images/subcategories/sub-food.jpg",
    imageAlt: "Clean modern hygienic food processing facility and packaging line",
    heroConcept: "Safe Processing. Hygienic Packaging. Reliable Food & Beverage Supply.",
    summary:
      "Food manufacturing, cold/preservation packaging, vegetables & edible oils, food ingredients, beverage production, and compliant F&B trade.",
    intro:
      "Connecting farm output, ingredient science, hygienic processing plants, and modern packaging distribution to serve retail, institutional hospitality, and export F&B buyers.",
    approachNote:
      "Focused on traceability, food-grade packaging integrity, shelf-life preservation standards, and clean domestic and export distribution logistics.",
    disclaimer:
      "All food processing, additive sourcing, bottling, and beverage activities—specifically including any alcoholic beverage manufacturing, brewing, distilling, or trade—are undertaken strictly where FSSAI, state excise licences, and statutory clearances are duly obtained.",
    imagesPool: [
      "/assets/images/subcategories/sub-food.jpg",
      "/assets/images/subcategories/sub-beverages.jpg",
      "/assets/images/subcategories/sub-herbal.jpg",
      "/assets/images/subcategories/sub-cargo-port.jpg",
      "/assets/images/divisions/agriculture.jpg",
      "/assets/images/divisions/industrial.jpg",
    ],
    subcategories: [
      {
        title: "Food Manufacturing",
        focus: "Hygienic grading, primary processing, semi-processed staples, and finished packaged foods.",
        image: "/assets/images/subcategories/sub-food.jpg",
        items: [
          "Food Manufacturing",
          "Food Processing",
          "Raw Food Products",
          "Semi-Processed Food Products",
          "Processed Food Products",
        ],
      },
      {
        title: "Food Preservation & Packaging",
        focus: "Shelf-life retention processes and food-safe primary, secondary, and export packaging.",
        image: "/assets/images/divisions/industrial.jpg",
        items: ["Food Preservation", "Food Packaging"],
      },
      {
        title: "Agricultural Food Products",
        focus: "Fresh graded vegetables and refined/cold-pressed edible oils sourced from vetted mills.",
        image: "/assets/images/divisions/agriculture.jpg",
        items: ["Vegetables", "Edible Oils"],
      },
      {
        title: "Food Ingredients",
        focus: "Permitted food-grade preservatives, stabilising additives, and culinary formulation ingredients.",
        image: "/assets/images/subcategories/sub-food.jpg",
        items: ["Food Preservatives", "Food Additives", "Food Ingredients"],
      },
      {
        title: "Beverage Industry",
        focus: "Compliant beverage plant setup, licensed brewing/distilling operations, and automated bottling.",
        image: "/assets/images/subcategories/sub-food.jpg",
        items: ["Beverage Manufacturing", "Beverage Processing", "Brewing", "Distilling", "Bottling"],
      },
      {
        title: "Beverage Products",
        focus: "Licensed alcoholic spirits/beverages alongside refreshing non-alcoholic drinks.",
        image: "/assets/images/subcategories/sub-food.jpg",
        items: ["Alcoholic Beverages", "Non-Alcoholic Beverages"],
      },
      {
        title: "Food & Beverage Trade",
        focus: "Wholesale domestic distribution, institutional supply chains, and F&B import/export.",
        image: "/assets/images/subcategories/sub-food.jpg",
        items: ["Food Trading", "Beverage Trading", "Food & Beverage Distribution", "Import & Export"],
      },
    ],
  },
  {
    number: "15",
    title: "Metals & Metal Products",
    shortTitle: "Metals & Alloys",
    group: "industrial-trade",
    icon: "layers",
    themeVariant: "industrial",
    image: "/assets/images/subcategories/sub-metals.jpg",
    imageAlt: "Precision rolled steel coils and industrial non-ferrous metal inventory",
    heroConcept: "Ferrous & Non-Ferrous Integrity. Industrial Fabrication & Metal Supply.",
    summary:
      "Ferrous and non-ferrous metal trading, alloys, recoverable metal scrap, custom fabrication, metal processing, and global import/export.",
    intro:
      "Supporting shipbuilding, construction, machinery OEMs, and heavy engineering with spec-verified steel sections, non-ferrous plates, engineered alloys, recycled scrap feedstock, and precision fabricated assemblies.",
    approachNote:
      "Mill test certificate alignment, metallurgical grade accuracy, disciplined commodity procurement, and reliable containerised or domestic fleet delivery.",
    disclaimer:
      "Metal scrap trading, alloy processing, and import/export shipments comply strictly with Directorate General of Foreign Trade (DGFT) norms, pre-shipment inspection guidelines, and GST invoicing standards.",
    imagesPool: [
      "/assets/images/subcategories/sub-metals.jpg",
      "/assets/images/subcategories/sub-nonferrous.jpg",
      "/assets/images/subcategories/sub-spares.jpg",
      "/assets/images/subcategories/sub-cargo-port.jpg",
      "/assets/images/divisions/industrial.jpg",
      "/assets/images/subcategories/sub-machinery.jpg",
    ],
    subcategories: [
      {
        title: "Ferrous Metals",
        focus: "Structural steel plates, marine-grade iron/steel sections, bars, and ferrous bulk trading.",
        image: "/assets/images/subcategories/sub-metals.jpg",
        items: ["Ferrous Metal Products", "Ferrous Metal Trading"],
      },
      {
        title: "Non-Ferrous Metals",
        focus: "Aluminium, copper, brass, zinc, titanium, and specialised non-ferrous industrial stock.",
        image: "/assets/images/divisions/industrial.jpg",
        items: ["Non-Ferrous Metal Products", "Non-Ferrous Metal Trading"],
      },
      {
        title: "Metal Materials",
        focus: "Sorted industrial metal scrap, engineered alloys, and CNC/welded fabricated metal components.",
        image: "/assets/images/subcategories/sub-metals.jpg",
        items: ["Metal Scrap", "Metal Alloys", "Fabricated Metal Products"],
      },
      {
        title: "Metal Industry Trade",
        focus: "Cross-border sourcing, domestic procurement, heat/surface metal processing, and distribution.",
        image: "/assets/images/subcategories/sub-machinery.jpg",
        items: ["Metal Import & Export", "Metal Buying & Selling", "Metal Distribution", "Metal Processing"],
      },
    ],
  },
  {
    number: "16",
    title: "Electronics & Technology Products",
    shortTitle: "Electronics & Systems",
    group: "tech-agri",
    icon: "cpu",
    themeVariant: "technology",
    image: "/assets/images/subcategories/sub-electronics.jpg",
    imageAlt: "Clean modern electronics assembly laboratory and micro-component instrumentation",
    heroConcept: "Dependable Hardware. Integrated Technology Systems. Global Sourcing.",
    summary:
      "Electronic devices, circuit components, integrated hardware/control systems, and cross-border electronics trade & distribution.",
    intro:
      "Enabling commercial enterprises, industrial OEMs, and retail ecosystems with vetted electronic assemblies, precision semiconductor/PCB components, and integrated operational hardware.",
    approachNote:
      "Vendor qualification focused on authentic component provenance, BIS compliance verification, anti-static handling, and steady supply continuity.",
    disclaimer:
      "Electronic hardware imports, telecommunications-linked devices, and consumer systems are traded in accordance with BIS CRS registration, customs compliance, and E-Waste extended producer norms.",
    imagesPool: [
      "/assets/images/subcategories/sub-electronics.jpg",
      "/assets/images/divisions/technology.jpg",
      "/assets/images/subcategories/sub-ai-digital.jpg",
      "/assets/images/subcategories/sub-cargo-port.jpg",
    ],
    subcategories: [
      {
        title: "Electronic Devices",
        focus: "End-user commercial devices and ruggedised industrial/institutional electronic hardware.",
        image: "/assets/images/subcategories/sub-electronics.jpg",
        items: ["Electronic Devices", "Electronic Equipment"],
      },
      {
        title: "Electronic Components",
        focus: "Active/passive semiconductors, connectors, power modules, and certified spares.",
        image: "/assets/images/divisions/technology.jpg",
        items: ["Electronic Components", "Electronic Accessories"],
      },
      {
        title: "Electronic Systems",
        focus: "Synchronised instrumentation cabinets, telemetry setups, and enterprise tech hardware.",
        image: "/assets/images/subcategories/sub-ai-digital.jpg",
        items: ["Electronic Systems", "Technology Systems"],
      },
      {
        title: "Electronics Trade",
        focus: "International component procurement, B2B electronics trading, and multi-region distribution.",
        image: "/assets/images/subcategories/sub-electronics.jpg",
        items: ["Electronics Import & Export", "Electronics Trading", "Electronics Distribution"],
      },
    ],
  },
  {
    number: "17",
    title: "Industrial Waste Management & Recycling",
    shortTitle: "Waste & Recycling",
    group: "maritime-infra",
    icon: "recycle",
    themeVariant: "environment",
    image: "/assets/images/divisions/environment.jpg",
    imageAlt: "Modern circular material recovery and clean industrial recycling plant",
    heroConcept: "Circular Recovery. Traceable Handling. Responsible Environmental Care.",
    summary:
      "Industrial, metallic, electronic, chemical, and specialised satellite/aerospace waste collection, safe processing, resource recycling, and compliance.",
    intro:
      "Industrial productivity demands accountable end-of-life material stewardship. Scavex coordinates segmented collection, material segregation, metal and e-waste recovery, and compliant hazardous/specialised stream handling.",
    approachNote:
      "Every waste stream is documented by category—ensuring recyclable fractions re-enter productive manufacturing while non-recoverable fractions reach authorised disposal channels.",
    disclaimer:
      "All industrial, electronic, metallic, chemical, and specialised satellite-related waste handling is coordinated strictly with CPCB/SPCB-authorised recyclers, TSDF operators, and statutory manifest regulations.",
    imagesPool: [
      "/assets/images/divisions/environment.jpg",
      "/assets/images/subcategories/sub-circular-recovery.jpg",
      "/assets/images/subcategories/sub-ewaste.jpg",
      "/assets/images/subcategories/sub-metals.jpg",
      "/assets/images/subcategories/sub-chemical-waste.jpg",
      "/assets/images/subcategories/sub-satellite-waste.jpg",
    ],
    subcategories: [
      {
        title: "Waste Collection",
        focus: "Scheduled manifest-tracked collection across factory, metal, e-waste, chemical, and aerospace streams.",
        image: "/assets/images/divisions/environment.jpg",
        items: [
          "Industrial Waste Collection",
          "Metallic Waste Collection",
          "Electronic Waste Collection",
          "Chemical Waste Collection",
          "Satellite-Related Waste Collection",
        ],
      },
      {
        title: "Waste Processing",
        focus: "Mechanical dismantling, sorting, shredding, and controlled chemical stabilisation workflows.",
        image: "/assets/images/subcategories/sub-ewaste.jpg",
        items: [
          "Industrial Waste Processing",
          "Metallic Waste Processing",
          "Electronic Waste Processing",
          "Chemical Waste Processing",
        ],
      },
      {
        title: "Waste Recycling",
        focus: "High-purity secondary metal smelting feedstock and precious PCB component reclamation.",
        image: "/assets/images/subcategories/sub-metals.jpg",
        items: ["Industrial Waste Recycling", "Metal Recycling", "Electronic Waste Recycling"],
      },
      {
        title: "Waste Disposal & Management",
        focus: "Traceable safe disposal coordination for regulated chemical and specialised orbital/aerospace scrap.",
        image: "/assets/images/divisions/environment.jpg",
        items: ["Industrial Waste Disposal", "Chemical Waste Management", "Satellite-Related Waste Management"],
      },
      {
        title: "Environmental Management",
        focus: "Zero-waste-to-landfill workflow roadmaps and statutory environmental audit documentation support.",
        image: "/assets/images/subcategories/sub-ewaste.jpg",
        items: ["Sustainable Waste Management", "Environmental Compliance"],
      },
    ],
  },
  {
    number: "18",
    title: "Real Estate, Construction & Infrastructure",
    shortTitle: "Real Estate & Infra",
    group: "maritime-infra",
    icon: "building",
    themeVariant: "infrastructure",
    image: "/assets/images/divisions/infrastructure.jpg",
    imageAlt: "Clean modern architectural skyline and civil infrastructure engineering",
    heroConcept: "Structural Durability. Civil Execution. Water & Land Development.",
    summary:
      "Real estate brokerage/development, commercial & civil construction, public/private infrastructure works, canal building, and water systems.",
    intro:
      "Shaping enduring physical assets across residential, commercial, industrial, and hydrological projects—bringing structural discipline, civil supervision, and water resource engineering together.",
    approachNote:
      "Clear site due diligence, structural quality monitoring, practical milestone scheduling, and engineered canal/water-distribution utility integration.",
    disclaimer:
      "Real estate transactions, construction builds, and water infrastructure contracts operate subject to RERA registrations, local municipal building sanctions, and environmental clearances where mandated.",
    imagesPool: [
      "/assets/images/divisions/infrastructure.jpg",
      "/assets/images/subcategories/sub-realestate.jpg",
      "/assets/images/subcategories/sub-canal.jpg",
      "/assets/images/subcategories/sub-water.jpg",
      "/assets/images/hero/infrastructure.jpg",
    ],
    subcategories: [
      {
        title: "Real Estate",
        focus: "Advisory, land/commercial site development, and ongoing asset stewardship.",
        image: "/assets/images/subcategories/sub-realestate.jpg",
        items: ["Real Estate Services", "Property Development", "Property Management"],
      },
      {
        title: "Building Construction",
        focus: "Turnkey residential, industrial warehouse, institutional, and commercial office builds.",
        image: "/assets/images/divisions/infrastructure.jpg",
        items: ["Building Construction", "Commercial Construction", "Construction Projects"],
      },
      {
        title: "Infrastructure Development",
        focus: "Civil roads, industrial parks, utility corridors, and allied structural engineering works.",
        image: "/assets/images/hero/infrastructure.jpg",
        items: ["Infrastructure Development", "Infrastructure Projects", "Allied Construction Works"],
      },
      {
        title: "Canal & Water Infrastructure",
        focus: "Irrigation canals, drainage alignment, water treatment plumbing, and pumping hardware.",
        image: "/assets/images/subcategories/sub-water.jpg",
        items: ["Canal Construction", "Water Management Systems", "Water Management Equipment"],
      },
    ],
  },
  {
    number: "19",
    title: "Printing, Publishing & Materials",
    shortTitle: "Printing & Publishing",
    group: "media-spirituality",
    icon: "printer",
    themeVariant: "cinema",
    image: "/assets/images/subcategories/sub-printing.jpg",
    imageAlt: "High-precision offset printing press producing crisp corporate and editorial books",
    heroConcept: "Sharp Print Precision. Editorial Publishing. Specialty Substrates.",
    summary:
      "Commercial offset/digital printing, book publishing, UV & modern print technologies, specialty paper grades, and fabricated acrylic displays.",
    intro:
      "Delivering crisp corporate collateral, educational books, industrial packaging prints, and fabricated paper & acrylic substrates tailored for brands, publishers, and institutions.",
    approachNote:
      "Colour-calibrated pre-press checking, durable binding and finishing options, and reliable bulk paper/acrylic stock sourcing.",
    disclaimer:
      "Publishing and commercial printing services observe applicable copyright ownership verification and Press and Registration of Periodicals/Books compliance requirements.",
    imagesPool: [
      "/assets/images/subcategories/sub-printing.jpg",
      "/assets/images/subcategories/sub-acrylic.jpg",
      "/assets/images/divisions/cinema.jpg",
      "/assets/images/about-corporate.jpg",
    ],
    subcategories: [
      {
        title: "Printing Services",
        focus: "High-volume commercial catalogues, paperback/hardcover book runs, and digital/UV printing.",
        image: "/assets/images/subcategories/sub-printing.jpg",
        items: ["Commercial Printing", "Book Printing", "Modern Printing Technologies"],
      },
      {
        title: "Publishing",
        focus: "Manuscript typesetting, ISBN coordination, editorial layout, and multi-format publishing.",
        image: "/assets/images/about-corporate.jpg",
        items: ["Book Publishing", "Printing & Publishing Services"],
      },
      {
        title: "Printing Materials",
        focus: "Fine printing papers, laser-cut/formed acrylic displays, inks, and consumables.",
        image: "/assets/images/subcategories/sub-printing.jpg",
        items: ["Paper Products", "Acrylic Products", "Printing Materials", "Allied Printing Products"],
      },
    ],
  },
  {
    number: "20",
    title: "Medical Equipment & Surgical Products",
    shortTitle: "Medical & Surgical",
    group: "industrial-trade",
    icon: "medical",
    themeVariant: "consulting",
    image: "/assets/images/subcategories/sub-medical.jpg",
    imageAlt: "Modern bright sterile clinical diagnostics and medical equipment showroom",
    heroConcept: "Clinical Reliability. Compliant Sourcing. Healthcare Supply Support.",
    summary:
      "Hospital medical devices, surgical instruments & consumables, licensed third-party medicinal molecules, and institutional healthcare trade.",
    intro:
      "Serving clinics, diagnostic centres, multi-specialty hospitals, and healthcare distributors with dependable clinical hardware, sterile surgical items, and compliant third-party pharmaceutical coordination.",
    approachNote:
      "Strict documentation checks across batch traceability, medical device classifications, cold-chain awareness, and institutional supply timelines.",
    disclaimer:
      "Medical devices, surgical products, and medicinal molecules (coordinated solely via WHO-GMP / licensed third-party pharmaceutical manufacturers) are supplied strictly under Drugs and Cosmetics Act and CDSCO licensing rules.",
    imagesPool: [
      "/assets/images/subcategories/sub-medical.jpg",
      "/assets/images/subcategories/sub-surgical.jpg",
      "/assets/images/subcategories/sub-pharma.jpg",
      "/assets/images/subcategories/sub-ppe-lubricants.jpg",
      "/assets/images/divisions/industrial.jpg",
    ],
    subcategories: [
      {
        title: "Medical Equipment",
        focus: "Diagnostic instrumentation, patient-monitoring devices, and hospital ward equipment.",
        image: "/assets/images/subcategories/sub-medical.jpg",
        items: ["Medical Equipment", "Medical Devices"],
      },
      {
        title: "Surgical Products",
        focus: "Precision stainless surgical instruments, OT consumables, dressings, and theatre items.",
        image: "/assets/images/subcategories/sub-medical.jpg",
        items: ["Surgical Equipment", "Surgical Items"],
      },
      {
        title: "Medicinal Products",
        focus: "Compliant molecular formulation coordination exclusively through licensed third-party plants.",
        image: "/assets/images/subcategories/sub-medical.jpg",
        items: ["Medicinal Molecules", "Third-Party Manufacturing"],
      },
      {
        title: "Medical Trade",
        focus: "B2B healthcare procurement, pharmacy-network supply, and medical product distribution.",
        image: "/assets/images/subcategories/sub-medical.jpg",
        items: ["Medical Product Trading", "Medical Product Distribution"],
      },
    ],
  },
  {
    number: "21",
    title: "Agriculture, Fertilizers & Organic Farming",
    shortTitle: "Agriculture & Organics",
    group: "tech-agri",
    icon: "leaf",
    themeVariant: "agriculture",
    image: "/assets/images/divisions/agriculture.jpg",
    imageAlt: "Lush irrigated Indian farmland with healthy green crops under daylight sky",
    heroConcept: "Healthy Soils. Higher Crop Yield. Modern Organic Farming.",
    summary:
      "Soil saturation solutions, agricultural catalysts, balanced nutritional fertilisers, organic farming machinery, and agri-commodity trading.",
    intro:
      "Empowering Indian farmers, FPOs, estates, and commercial agribusinesses to rejuvenate tired soils, conserve irrigation water through saturation solutions, and transition productively toward organic practices.",
    approachNote:
      "Field-tested soil health focus paired with practical mechanisation and dependable dealer/FPO supply channels.",
    disclaimer:
      "Fertiliser, agricultural catalyst, and soil conditioner products are distributed strictly in compliance with the Fertiliser (Control) Order (FCO) and state agricultural department approvals.",
    imagesPool: [
      "/assets/images/divisions/agriculture.jpg",
      "/assets/images/subcategories/sub-tractor-farm.jpg",
      "/assets/images/subcategories/sub-soil.jpg",
      "/assets/images/subcategories/sub-herbal.jpg",
      "/assets/images/subcategories/sub-cattle.jpg",
    ],
    subcategories: [
      {
        title: "Agricultural Solutions",
        focus: "Moisture-holding soil conditioning and holistic farm yield improvement strategies.",
        image: "/assets/images/subcategories/sub-soil.jpg",
        items: ["Soil Saturation Solutions", "Agricultural Productivity Solutions"],
      },
      {
        title: "Agricultural Inputs",
        focus: "Bio-available crop catalysts and balanced macro/micro-nutritional fertilisers.",
        image: "/assets/images/divisions/agriculture.jpg",
        items: ["Agricultural Catalysts", "Nutritional Fertilizers"],
      },
      {
        title: "Agricultural Equipment",
        focus: "Field implements, sprayers, soil prep tools, and purpose-built organic cultivation hardware.",
        image: "/assets/images/subcategories/sub-soil.jpg",
        items: ["Agricultural Equipment", "Organic Farming Equipment"],
      },
      {
        title: "Organic Farming",
        focus: "Chemical-free crop transition advisory and bulk agricultural produce/input trading.",
        image: "/assets/images/divisions/agriculture.jpg",
        items: ["Organic Farming Solutions", "Agricultural Product Trading"],
      },
    ],
  },
  {
    number: "22",
    title: "Animal Husbandry & Cattle Feed",
    shortTitle: "Animal Husbandry & Feed",
    group: "tech-agri",
    icon: "leaf",
    themeVariant: "agriculture",
    image: "/assets/images/subcategories/sub-cattle.jpg",
    imageAlt: "Healthy dairy cattle and balanced compound cattle nutrition feed",
    heroConcept: "Balanced Livestock Nutrition. Stronger Rural Dairy Livelihoods.",
    summary:
      "Compound cattle feed formulation, pellet manufacturing, dairy/livestock inputs, and dependable rural dealer distribution.",
    intro:
      "Nutrition is the backbone of healthy livestock and profitable dairy farming. Scavex develops, manufactures, trades, and distributes balanced compound feeds and practical animal husbandry products.",
    approachNote:
      "Consistent protein-energy-mineral balancing, clean raw-grain milling standards, and fresh bag delivery to rural cooperatives and farms.",
    disclaimer:
      "Animal feeds and livestock supplements adhere strictly to BIS animal feed guidelines, FSSAI veterinary feed compliance where applicable, and clean storage rules.",
    imagesPool: [
      "/assets/images/subcategories/sub-cattle.jpg",
      "/assets/images/divisions/agriculture.jpg",
    ],
    subcategories: [
      {
        title: "Cattle Feed",
        focus: "Pelleted/mash compound nutrition formulas, dedicated milling, and wholesale feed trade.",
        image: "/assets/images/subcategories/sub-cattle.jpg",
        items: ["Compound Cattle Feed", "Cattle Feed Manufacturing", "Cattle Feed Trading"],
      },
      {
        title: "Animal Husbandry",
        focus: "Mineral mixtures, livestock care supplies, and reliable last-mile dairy belt distribution.",
        image: "/assets/images/subcategories/sub-cattle.jpg",
        items: ["Animal Husbandry Products", "Allied Animal Feed Products", "Animal Feed Distribution"],
      },
    ],
  },
  {
    number: "23",
    title: "Government Schemes & Development Support",
    shortTitle: "Govt Schemes & Welfare",
    group: "advisory",
    icon: "users",
    themeVariant: "social",
    image: "/assets/images/divisions/social.jpg",
    imageAlt: "Community entrepreneurship orientation and government scheme awareness workshop",
    heroConcept: "Connecting Citizens & MSMEs to Public Opportunities.",
    summary:
      "Private facilitation and documentation assistance for Central and State government schemes, MSME entrepreneurship programmes, and welfare awareness.",
    intro:
      "Many eligible entrepreneurs, artisans, MSMEs, and community groups miss official development subsidies simply because application documentation feels complex. Scavex bridges that information and paperwork gap cleanly.",
    approachNote:
      "We help applicants verify eligibility criteria, compile project reports and KYC/GST checklists, and submit accurate dossiers through official portals.",
    disclaimer:
      "Scavex Ventures India Pvt Ltd is an independent private enterprise, not a government body. We provide documentation assistance and facilitation only; sanction or disbursal of any Central/State government scheme lies solely with the respective public authority.",
    imagesPool: [
      "/assets/images/divisions/social.jpg",
      "/assets/images/subcategories/sub-scheme-facilitation.jpg",
      "/assets/images/subcategories/sub-lobbying.jpg",
      "/assets/images/about-corporate.jpg",
    ],
    subcategories: [
      {
        title: "Central Government Schemes",
        focus: "Awareness, DPR alignment, and application facilitation for Central Ministry & MSME programmes.",
        image: "/assets/images/subcategories/sub-scheme-facilitation.jpg",
        items: ["Central Government Scheme Assistance", "Central Government Scheme Facilitation"],
      },
      {
        title: "State Government Schemes",
        focus: "Regional subsidy awareness, industrial-policy documentation, and state portal guidance.",
        image: "/assets/images/divisions/social.jpg",
        items: ["State Government Scheme Assistance", "State Government Scheme Facilitation"],
      },
      {
        title: "Entrepreneurship Development",
        focus: "Founder readiness workshops, business plan preparation, and early-stage enterprise coaching.",
        image: "/assets/images/divisions/social.jpg",
        items: ["Entrepreneurship Development Programmes", "Business Development Support"],
      },
      {
        title: "Social Welfare",
        focus: "Citizen welfare eligibility awareness and grassroots social empowerment facilitation.",
        image: "/assets/images/subcategories/sub-scheme-facilitation.jpg",
        items: ["Social Welfare Schemes", "Social Development Support"],
      },
      {
        title: "Government Support Services",
        focus: "Compliance coordination, follow-up tracking, and allied project-facilitation support.",
        image: "/assets/images/subcategories/sub-scheme-facilitation.jpg",
        items: ["Government Scheme Facilitation", "Allied Support Services"],
      },
    ],
  },
  {
    number: "24",
    title: "Textile Industry & Textile Machinery",
    shortTitle: "Textiles & Machinery",
    group: "industrial-trade",
    icon: "shirt",
    themeVariant: "industrial",
    image: "/assets/images/subcategories/sub-textiles.jpg",
    imageAlt: "Bright high-speed weaving looms and quality cotton yarn production in Tamil Nadu",
    heroConcept: "From Yarn & Fabric Trade to Precision Textile Mill Machinery.",
    summary:
      "Woven/knitted fabrics, garments, yarns, textile brand marketing, wholesale/export trade, weaving/spinning machinery, leasing, and maintenance.",
    intro:
      "Anchored near Tamil Nadu's vibrant textile belt surrounding Udumalpet, Tiruppur, and Coimbatore, Scavex serves both ends of the apparel value chain: finished textile products alongside industrial looms, tools, and mill engineering support.",
    approachNote:
      "Quality yarn-count consistency, responsive apparel branding, and end-to-end mill machinery installation, leasing, and preventive maintenance.",
    disclaimer:
      "Textile exports, machinery imports, and branded garment distribution comply strictly with textile labelling standards, DGFT export norms, and factory safety laws.",
    imagesPool: [
      "/assets/images/subcategories/sub-textiles.jpg",
      "/assets/images/subcategories/sub-machinery.jpg",
      "/assets/images/subcategories/sub-spares.jpg",
      "/assets/images/subcategories/sub-cargo-port.jpg",
      "/assets/images/divisions/industrial.jpg",
    ],
    subcategories: [
      {
        title: "Textile Products",
        focus: "Natural and blended yarns, woven/knitted yardage, finished garments, and raw textile inputs.",
        image: "/assets/images/subcategories/sub-textiles.jpg",
        items: ["Fabrics", "Garments", "Yarns", "Textile Materials"],
      },
      {
        title: "Textile Branding & Marketing",
        focus: "Private-label apparel positioning, catalogue styling, and B2B/B2C textile market activation.",
        image: "/assets/images/subcategories/sub-textiles.jpg",
        items: ["Textile Branding", "Textile Marketing"],
      },
      {
        title: "Textile Trade & Distribution",
        focus: "Bulk mill-gate wholesale, curated retail supply, dealer distribution, and global textile export.",
        image: "/assets/images/subcategories/sub-textiles.jpg",
        items: ["Textile Wholesale", "Textile Retail", "Textile Distribution", "Textile Import & Export"],
      },
      {
        title: "Textile Machinery",
        focus: "Spinning, weaving, knitting, dyeing machines, spare tools, and precision loom accessories.",
        image: "/assets/images/subcategories/sub-machinery.jpg",
        items: ["Textile Machinery", "Textile Equipment", "Textile Tools", "Textile Accessories"],
      },
      {
        title: "Textile Machinery Services",
        focus: "Factory floor commissioning, flexible equipment leasing, and scheduled AMC maintenance.",
        image: "/assets/images/divisions/industrial.jpg",
        items: ["Machinery Installation", "Machinery Leasing", "Machinery Maintenance"],
      },
    ],
  },
  {
    number: "25",
    title: "Cryptocurrency & Blockchain Solutions",
    shortTitle: "Blockchain & Crypto Tech",
    group: "tech-agri",
    icon: "blocks",
    themeVariant: "technology",
    image: "/assets/images/subcategories/sub-blockchain.jpg",
    imageAlt: "Clean light futuristic digital ledger node architecture and cryptographic security",
    heroConcept: "Distributed Ledger Engineering. Digital Asset Infrastructure.",
    summary:
      "Blockchain software systems, smart-contract token architecture, digital wallet engineering, exchange software infrastructure, and Web3 product development.",
    intro:
      "Focusing strictly on software architecture, cryptographic engineering, and enterprise Web3 systems, Scavex builds and explores blockchain applications, non-custodial wallet tools, exchange software interfaces, and tokenisation mechanics.",
    approachNote:
      "Security-first software engineering, clean UX design, and transparent separation between technology development and regulated financial services.",
    disclaimer:
      "Blockchain software, token engineering, wallet interfaces, and exchange-related technology development are strictly technical solutions and do NOT constitute investment advice, securities offerings, or unlicensed Virtual Digital Asset (VDA) financial services under RBI, SEBI, FIU-IND, or FEMA rules.",
    imagesPool: [
      "/assets/images/subcategories/sub-blockchain.jpg",
      "/assets/images/divisions/technology.jpg",
      "/assets/images/subcategories/sub-ai-digital.jpg",
    ],
    subcategories: [
      {
        title: "Cryptocurrency Products",
        focus: "Technical product engineering for compliant digital asset software and enterprise ledgers.",
        image: "/assets/images/subcategories/sub-blockchain.jpg",
        items: ["Cryptocurrency Products", "Digital Asset Solutions"],
      },
      {
        title: "Cryptocurrency Services",
        focus: "User-friendly wallet UI/security architecture and order-matching exchange platform software.",
        image: "/assets/images/divisions/technology.jpg",
        items: ["Cryptocurrency Wallets", "Cryptocurrency Exchanges"],
      },
      {
        title: "Blockchain Development",
        focus: "Bespoke decentralised ledger applications, smart contracts, and technical token creation.",
        image: "/assets/images/subcategories/sub-ai-digital.jpg",
        items: ["Blockchain-Based Solutions", "Token Creation"],
      },
    ],
  },
  {
    number: "26",
    title: "Mining, Minerals & Geological Resources",
    shortTitle: "Mining & Minerals",
    group: "maritime-infra",
    icon: "mountain",
    themeVariant: "infrastructure",
    image: "/assets/images/subcategories/sub-mining.jpg",
    imageAlt: "Responsible mineral survey operations and modern geological resource processing",
    heroConcept: "Geological Precision. Compliant Extraction Support. Refined Ores.",
    summary:
      "Geological prospecting, scientific mineral exploration, responsible mining coordination, ore processing/refining, and industrial mineral resources.",
    intro:
      "Supporting industrial metals, construction aggregates, and specialty mineral supply chains through structured geological surveying, responsible extraction operations, ore beneficiation, and mineral refining coordination.",
    approachNote:
      "Environmental safeguard alignment, transparent concession governance, and modern mineral separation engineering.",
    disclaimer:
      "All prospecting, mining operations, mineral extraction, ore transport, and refining activities are executed strictly against valid statutory leases, MMDR Act approvals, environmental clearances, and State Directorate of Geology and Mining permits.",
    imagesPool: [
      "/assets/images/subcategories/sub-mining.jpg",
      "/assets/images/subcategories/sub-metals.jpg",
      "/assets/images/subcategories/sub-nonferrous.jpg",
      "/assets/images/divisions/infrastructure.jpg",
    ],
    subcategories: [
      {
        title: "Mineral Exploration",
        focus: "Geological desktop mapping, core sampling coordination, and preliminary deposit prospecting.",
        image: "/assets/images/subcategories/sub-mining.jpg",
        items: ["Mineral Exploration", "Mineral Prospecting"],
      },
      {
        title: "Mining Operations",
        focus: "Structured mine planning, haulage logistics, and compliant licensed mineral extraction support.",
        image: "/assets/images/subcategories/sub-mining.jpg",
        items: ["Mining Operations", "Mineral Extraction"],
      },
      {
        title: "Mineral Processing",
        focus: "Crushing, screening, beneficiation, purity upgrading, and metallurgical refining.",
        image: "/assets/images/subcategories/sub-metals.jpg",
        items: ["Mineral Processing", "Mineral Refining"],
      },
      {
        title: "Ore & Metal Resources",
        focus: "Commercial ore scouting, industrial grade assessment, metallic concentrates, and resource trading.",
        image: "/assets/images/subcategories/sub-metals.jpg",
        items: ["Ore Exploration", "Ore Processing", "Metal Resources", "Geological Resources"],
      },
    ],
  },
];

// Bespoke & Generated Domain Image Assignment per Subcategory
const SUB_IMAGE_OVERRIDES = {
  "01:professional-consultancy": "/assets/images/subcategories/sub-mgmt.jpg",
  "01:scientific-services": "/assets/images/subcategories/sub-tech-consult.jpg",
  "01:technical-services": "/assets/images/hero/infrastructure.jpg",
  "02:ship-design-and-engineering": "/assets/images/subcategories/sub-ship-design.jpg",
  "02:shipbuilding-and-construction": "/assets/images/subcategories/sub-shipyard-build.jpg",
  "02:marine-supervision": "/assets/images/divisions/maritime.jpg",
  "02:classification-and-compliance": "/assets/images/subcategories/sub-class-society.jpg",
  "02:maritime-consultancy": "/assets/images/subcategories/sub-marine-oem.jpg",
  "03:film-production": "/assets/images/subcategories/sub-film-prod.jpg",
  "03:film-development": "/assets/images/subcategories/sub-script.jpg",
  "03:film-distribution-and-exhibition": "/assets/images/subcategories/sub-theatre.jpg",
  "03:cinema-infrastructure": "/assets/images/divisions/cinema.jpg",
  "03:media-and-content-production": "/assets/images/subcategories/sub-ai-digital.jpg",
  "03:events-and-entertainment": "/assets/images/subcategories/sub-events.jpg",
  "04:astrology": "/assets/images/subcategories/sub-astrology.jpg",
  "04:numerology-and-palmistry": "/assets/images/subcategories/sub-palmistry.jpg",
  "04:vasthu-services": "/assets/images/subcategories/sub-vastu.jpg",
  "04:spiritual-guidance": "/assets/images/divisions/spirituality.jpg",
  "04:rituals-and-ceremonies": "/assets/images/subcategories/sub-rituals.jpg",
  "04:spiritual-products": "/assets/images/subcategories/sub-gemstones.jpg",
  "04:online-and-offline-services": "/assets/images/subcategories/sub-josiyar.jpg",
  "05:political-consultancy": "/assets/images/divisions/political.jpg",
  "05:election-management": "/assets/images/subcategories/sub-political-camp.jpg",
  "05:political-strategy": "/assets/images/subcategories/sub-lobbying.jpg",
  "05:public-relations-and-communication": "/assets/images/subcategories/sub-public-affairs.jpg",
  "06:corporate-lobbying": "/assets/images/subcategories/sub-lobbying.jpg",
  "06:government-relations": "/assets/images/subcategories/sub-public-affairs.jpg",
  "06:policy-and-advocacy": "/assets/images/divisions/political.jpg",
  "07:financial-consultancy": "/assets/images/subcategories/sub-finance.jpg",
  "07:financial-advisory": "/assets/images/subcategories/sub-fin-facilitation.jpg",
  "07:financial-facilitation": "/assets/images/about-corporate.jpg",
  "08:online-astrology": "/assets/images/subcategories/sub-josiyar.jpg",
  "08:astrology-services": "/assets/images/subcategories/sub-astrology.jpg",
  "08:spiritual-services": "/assets/images/divisions/spirituality.jpg",
  "08:astrology-products": "/assets/images/subcategories/sub-gemstones.jpg",
  "09:business-consultancy": "/assets/images/about-corporate.jpg",
  "09:management-consultancy": "/assets/images/subcategories/sub-mgmt.jpg",
  "09:business-strategy": "/assets/images/divisions/consulting.jpg",
  "09:market-and-brand-consultancy": "/assets/images/subcategories/sub-events.jpg",
  "09:financial-and-tax-advisory": "/assets/images/subcategories/sub-finance.jpg",
  "09:institutional-consultancy": "/assets/images/divisions/social.jpg",
  "09:corporate-supply": "/assets/images/subcategories/sub-spares.jpg",
  "10:agricultural-consultancy": "/assets/images/divisions/agriculture.jpg",
  "10:e-commerce-consultancy": "/assets/images/subcategories/sub-ecom.jpg",
  "10:advanced-technologies": "/assets/images/subcategories/sub-ai-digital.jpg",
  "10:digital-marketing": "/assets/images/divisions/technology.jpg",
  "10:business-optimisation": "/assets/images/subcategories/sub-tech-consult.jpg",
  "11:religious-services": "/assets/images/subcategories/sub-rituals.jpg",
  "11:spiritual-tourism": "/assets/images/subcategories/sub-pilgrimage.jpg",
  "11:spiritual-programmes": "/assets/images/divisions/spirituality.jpg",
  "11:religious-infrastructure": "/assets/images/subcategories/sub-vastu.jpg",
  "11:spiritual-guidance": "/assets/images/subcategories/sub-palmistry.jpg",
  "12:sports-management": "/assets/images/subcategories/sub-cricket-sports.jpg",
  "12:yoga-services": "/assets/images/divisions/sports.jpg",
  "12:fitness-and-training": "/assets/images/subcategories/sub-cricket-sports.jpg",
  "12:corporate-wellness": "/assets/images/divisions/sports.jpg",
  "12:health-and-wellness-products": "/assets/images/subcategories/sub-herbal.jpg",
  "13:industrial-machinery": "/assets/images/divisions/industrial.jpg",
  "13:industrial-components": "/assets/images/subcategories/sub-spares.jpg",
  "13:industrial-consumables": "/assets/images/subcategories/sub-ppe-lubricants.jpg",
  "13:industrial-safety": "/assets/images/subcategories/sub-ppe-lubricants.jpg",
  "13:industrial-trade": "/assets/images/subcategories/sub-cargo-port.jpg",
  "14:food-manufacturing": "/assets/images/subcategories/sub-food.jpg",
  "14:food-preservation-and-packaging": "/assets/images/divisions/industrial.jpg",
  "14:agricultural-food-products": "/assets/images/divisions/agriculture.jpg",
  "14:food-ingredients": "/assets/images/subcategories/sub-herbal.jpg",
  "14:beverage-industry": "/assets/images/subcategories/sub-beverages.jpg",
  "14:beverage-products": "/assets/images/subcategories/sub-beverages.jpg",
  "14:food-and-beverage-trade": "/assets/images/subcategories/sub-cargo-port.jpg",
  "15:ferrous-metals": "/assets/images/subcategories/sub-metals.jpg",
  "15:non-ferrous-metals": "/assets/images/subcategories/sub-nonferrous.jpg",
  "15:metal-materials": "/assets/images/subcategories/sub-spares.jpg",
  "15:metal-industry-trade": "/assets/images/subcategories/sub-cargo-port.jpg",
  "16:electronic-devices": "/assets/images/subcategories/sub-electronics.jpg",
  "16:electronic-components": "/assets/images/divisions/technology.jpg",
  "16:electronic-systems": "/assets/images/subcategories/sub-ai-digital.jpg",
  "16:electronics-trade": "/assets/images/subcategories/sub-cargo-port.jpg",
  "17:waste-collection": "/assets/images/divisions/environment.jpg",
  "17:waste-processing": "/assets/images/subcategories/sub-circular-recovery.jpg",
  "17:waste-recycling": "/assets/images/subcategories/sub-metals.jpg",
  "17:waste-disposal-and-management": "/assets/images/divisions/environment.jpg",
  "17:environmental-management": "/assets/images/subcategories/sub-circular-recovery.jpg",
  "18:real-estate": "/assets/images/subcategories/sub-realestate.jpg",
  "18:building-construction": "/assets/images/divisions/infrastructure.jpg",
  "18:infrastructure-development": "/assets/images/hero/infrastructure.jpg",
  "18:canal-and-water-infrastructure": "/assets/images/subcategories/sub-canal.jpg",
  "19:printing-services": "/assets/images/subcategories/sub-printing.jpg",
  "19:publishing": "/assets/images/subcategories/sub-acrylic.jpg",
  "19:printing-materials": "/assets/images/subcategories/sub-acrylic.jpg",
  "20:medical-equipment": "/assets/images/subcategories/sub-medical.jpg",
  "20:surgical-products": "/assets/images/subcategories/sub-surgical.jpg",
  "20:medicinal-products": "/assets/images/subcategories/sub-pharma.jpg",
  "20:medical-trade": "/assets/images/subcategories/sub-pharma.jpg",
  "21:agricultural-solutions": "/assets/images/subcategories/sub-soil.jpg",
  "21:agricultural-inputs": "/assets/images/divisions/agriculture.jpg",
  "21:agricultural-equipment": "/assets/images/subcategories/sub-tractor-farm.jpg",
  "21:organic-farming": "/assets/images/subcategories/sub-herbal.jpg",
  "22:cattle-feed": "/assets/images/subcategories/sub-cattle.jpg",
  "22:animal-husbandry": "/assets/images/divisions/agriculture.jpg",
  "23:central-government-schemes": "/assets/images/subcategories/sub-scheme-facilitation.jpg",
  "23:state-government-schemes": "/assets/images/divisions/social.jpg",
  "23:entrepreneurship-development": "/assets/images/about-corporate.jpg",
  "23:social-welfare": "/assets/images/divisions/social.jpg",
  "23:government-support-services": "/assets/images/subcategories/sub-lobbying.jpg",
  "24:textile-products": "/assets/images/subcategories/sub-textiles.jpg",
  "24:textile-branding-and-marketing": "/assets/images/subcategories/sub-textiles.jpg",
  "24:textile-trade-and-distribution": "/assets/images/subcategories/sub-cargo-port.jpg",
  "24:textile-machinery": "/assets/images/subcategories/sub-machinery.jpg",
  "24:textile-machinery-services": "/assets/images/subcategories/sub-spares.jpg",
  "25:cryptocurrency-products": "/assets/images/subcategories/sub-blockchain.jpg",
  "25:cryptocurrency-services": "/assets/images/divisions/technology.jpg",
  "25:blockchain-development": "/assets/images/subcategories/sub-ai-digital.jpg",
  "26:mineral-exploration": "/assets/images/subcategories/sub-mining.jpg",
  "26:mining-operations": "/assets/images/subcategories/sub-mining.jpg",
  "26:mineral-processing": "/assets/images/subcategories/sub-metals.jpg",
  "26:ore-and-metal-resources": "/assets/images/subcategories/sub-nonferrous.jpg",
};

// Strict Semantic Title-to-Image Resolver (never uses mismatched cross-domain fallbacks)
function matchAccurateDomainImage(div, sub, itemTitle, itemIdx, resolvedSubImg) {
  const t = itemTitle.toLowerCase();
  const s = sub.title.toLowerCase();

  // Waste, Space & Recycling Streams (lock distinct waste streams on item title first)
  if (/satellite|orbital|aerospace/.test(t)) return { img: "/assets/images/subcategories/sub-satellite-waste.jpg", exact: true, lockStrict: true };
  if (/chemical/.test(t)) return { img: "/assets/images/subcategories/sub-chemical-waste.jpg", exact: true, lockStrict: true };
  if (/electronic waste|e-waste/.test(t)) return { img: "/assets/images/subcategories/sub-ewaste.jpg", exact: true, lockStrict: true };
  if (/metallic waste|metal recycling/.test(t)) return { img: "/assets/images/subcategories/sub-metals.jpg", exact: true, lockStrict: true };
  if (/waste processing|recycling|circular/.test(t)) return { img: "/assets/images/subcategories/sub-circular-recovery.jpg", exact: true };

  // Maritime
  if (/ship design|naval/.test(t)) return { img: "/assets/images/subcategories/sub-ship-design.jpg", exact: true };
  if (/ship construction|shipbuilding|yard/.test(t)) return { img: "/assets/images/subcategories/sub-shipyard-build.jpg", exact: true };
  if (/irs|dnv|classification|statutory/.test(t)) return { img: "/assets/images/subcategories/sub-class-society.jpg", exact: true };
  if (/oem|make in india|marine product/.test(t)) return { img: "/assets/images/subcategories/sub-marine-oem.jpg", exact: true };

  // Astrology, Spirituality & Pilgrimage
  if (/palmistry/.test(t)) return { img: "/assets/images/subcategories/sub-palmistry.jpg", exact: true };
  if (/vasthu|vastu/.test(t)) return { img: "/assets/images/subcategories/sub-vastu.jpg", exact: true };
  if (/pooja|ritual/.test(t)) return { img: "/assets/images/subcategories/sub-rituals.jpg", exact: true };
  if (/gemstone|talisman|yantra/.test(t)) return { img: "/assets/images/subcategories/sub-gemstones.jpg", exact: true };
  if (/josiyar|online astrology|digital horoscope/.test(t)) return { img: "/assets/images/subcategories/sub-josiyar.jpg", exact: true };
  if (/pilgrim|spiritual tour/.test(t)) return { img: "/assets/images/subcategories/sub-pilgrimage.jpg", exact: true };
  if (/vedic astrology|horoscope/.test(t)) return { img: "/assets/images/subcategories/sub-astrology.jpg", exact: false };

  // Medical, Surgical & Pharma
  if (/surgical/.test(t)) return { img: "/assets/images/subcategories/sub-surgical.jpg", exact: true };
  if (/medicinal|third-party|pharma/.test(t)) return { img: "/assets/images/subcategories/sub-pharma.jpg", exact: true };
  if (/medical/.test(t)) return { img: "/assets/images/subcategories/sub-medical.jpg", exact: false };

  // Beverages, Cargo & Food
  if (/beverage|brewing|distilling|bottling/.test(t)) return { img: "/assets/images/subcategories/sub-beverages.jpg", exact: true };
  if (/vegetable|agricultural food/.test(t)) return { img: "/assets/images/divisions/agriculture.jpg", exact: true };
  if (/import & export|import and export|global trade|wholesale|distribution/.test(t) && !/animal|feed|wellness|textile|metal/.test(t)) {
    return { img: "/assets/images/subcategories/sub-cargo-port.jpg", exact: true };
  }

  // Metals & Industrial PPE/Spares
  if (/non-ferrous/.test(t)) return { img: "/assets/images/subcategories/sub-nonferrous.jpg", exact: true };
  if (/spare|tool|accessor|installation/.test(t)) return { img: "/assets/images/subcategories/sub-spares.jpg", exact: true };
  if (/safety|lubricant|consumable/.test(t)) return { img: "/assets/images/subcategories/sub-ppe-lubricants.jpg", exact: true };

  // Agriculture & Cattle Feed
  if (/tractor|agricultural equipment|organic farming equipment|farm machinery/.test(t)) {
    return { img: "/assets/images/subcategories/sub-tractor-farm.jpg", exact: true };
  }
  if (/soil|fertilizer|catalyst/.test(t)) return { img: "/assets/images/subcategories/sub-soil.jpg", exact: true };
  if (/cattle feed|animal husbandry/.test(t)) return { img: "/assets/images/subcategories/sub-cattle.jpg", exact: true };

  // Infrastructure & Water
  if (/canal|water/.test(t)) return { img: "/assets/images/subcategories/sub-canal.jpg", exact: true };
  if (/real estate/.test(t)) return { img: "/assets/images/subcategories/sub-realestate.jpg", exact: true };

  // Printing & Acrylic
  if (/acrylic/.test(t)) return { img: "/assets/images/subcategories/sub-acrylic.jpg", exact: true };

  // Cinema
  if (/script|story|screenplay/.test(t)) return { img: "/assets/images/subcategories/sub-script.jpg", exact: true };
  if (/theatre|multiplex/.test(t)) return { img: "/assets/images/subcategories/sub-theatre.jpg", exact: true };
  if (/event management/.test(t)) return { img: "/assets/images/subcategories/sub-events.jpg", exact: true };

  // Political & Public Affairs
  if (/speech|oration|public relations/.test(t)) return { img: "/assets/images/subcategories/sub-public-affairs.jpg", exact: true };
  if (/lobbying|parliament|legislative/.test(t)) return { img: "/assets/images/subcategories/sub-lobbying.jpg", exact: true };

  // Sports, Herbal & Schemes
  if (/herbal|natural wellness/.test(t)) return { img: "/assets/images/subcategories/sub-herbal.jpg", exact: true };
  if (/cricket|athletic|sports management/.test(t)) return { img: "/assets/images/subcategories/sub-cricket-sports.jpg", exact: false };
  if (/scheme/.test(t)) return { img: "/assets/images/subcategories/sub-scheme-facilitation.jpg", exact: false };
  if (/blockchain|token|wallet|exchange/.test(t)) return { img: "/assets/images/subcategories/sub-blockchain.jpg", exact: false };
  if (/metal/.test(s) && /iron|steel|alloy/.test(t)) return { img: "/assets/images/subcategories/sub-metals.jpg", exact: false };

  return { img: resolvedSubImg || div.image, exact: false };
}

// Deterministic domain-rich copy & visuals builder for all 313 items so every individual page is deeply informative, unique in context, and zero duplicate boilerplate
function buildItemDetails(div, sub, itemTitle, itemIdx, subIdx, resolvedSubImg, usedInSub, reservedExactImgs = new Set()) {
  const itemSlug = slugify(itemTitle);
  const subSlug = slugify(sub.title);
  const divSlug = slugify(div.title);
  const url = `/services/${divSlug}/${subSlug}/${itemSlug}.html`;
  const canonicalUrl = `https://scavex.in${url}`;

  const matched = matchAccurateDomainImage(div, sub, itemTitle, itemIdx, resolvedSubImg);
  const domainPool = [...new Set([
    matched.img,
    resolvedSubImg,
    ...(div.imagesPool || []),
    div.image,
  ].filter(Boolean))];

  let image = matched.img;
  if (matched.lockStrict) {
    image = matched.img;
  } else if (matched.exact && !usedInSub.has(matched.img)) {
    image = matched.img;
  } else {
    image =
      domainPool.find((c) => !usedInSub.has(c) && !reservedExactImgs.has(c)) ||
      domainPool.find((c) => !usedInSub.has(c)) ||
      matched.img;
  }
  usedInSub.add(image);
  const secondaryImage = domainPool.find((c) => c !== image) || div.image;

  const lower = itemTitle.toLowerCase();
  const isTrade = /trading|import|export|distribution|wholesale|retail|buying|selling|supply/.test(lower);
  const isConsulting = /consulting|consultancy|advisory|strategy|planning|research|liaison|advocacy|relations|facilitation/.test(lower);
  const isManufacturing = /manufacturing|production|processing|construction|development|creation|refining|extraction|bottling|brewing|distilling/.test(lower);
  const isSpiritual = /astrology|horoscope|numerology|palmistry|vasthu|spiritual|pooja|ritual|ceremon|gemstone|talisman|yantra|worship|religious/.test(lower);

  const variant = (itemIdx + subIdx) % 4;
  let modeLabel = "Specialist Execution";
  let whatItMeans = "";
  let whatScavexOffers = "";
  let processSteps = [];

  if (isSpiritual) {
    modeLabel = "Traditional & Cultural Guidance";
    const meansList = [
      `${itemTitle} within ${sub.title} draws from authentic Indian knowledge traditions, providing structured personal or spatial insight rooted in classical principles.`,
      `${itemTitle} interprets traditional Vedic and cultural frameworks to bring thoughtful clarity to personal milestones, family planning, and spatial harmony.`,
      `${itemTitle} under ${sub.title} preserves time-honoured interpretive disciplines while presenting calm, ethical, and practical everyday guidance.`,
      `${itemTitle} bridges ancestral Indian wisdom with modern consultative accessibility so seekers receive direct, respectful recommendations.`,
    ];
    const offersList = [
      `Scavex Ventures (including our ${div.number === "08" ? "Josiyar.in digital ecosystem" : "Astrology & Spiritual division"}) coordinates ${itemTitle.toLowerCase()} with respectful practitioner care and transparent scheduling.`,
      `Through Division ${div.number} (${div.shortTitle}), experienced scholars and coordinators arrange ${itemTitle.toLowerCase()} with clear language explanations and flexible online or on-site sessions.`,
      `Our coordination desk structures ${itemTitle.toLowerCase()} around ethical guidance, transparent deliverables, and respectful cultural fidelity across every engagement.`,
      `Clients accessing ${itemTitle.toLowerCase()} benefit from accountable coordination, clear consultation preparation, and direct integration with our digital spiritual ecosystem.`,
    ];
    whatItMeans = meansList[variant];
    whatScavexOffers = offersList[variant];
    processSteps = [
      { stage: "01", title: "Context Intake", desc: `Gathering accurate background details, dates, or spatial plans relevant to ${itemTitle.toLowerCase()}.` },
      { stage: "02", title: "Classical Evaluation", desc: `Applying verified traditional frameworks cleanly without exaggeration or fear-based claims.` },
      { stage: "03", title: "Clear Counsel", desc: `Presenting practical takeaways and calm recommendations in accessible everyday language.` },
      { stage: "04", title: "Ongoing Support", desc: `Optional follow-up consultations online or in person whenever life milestones evolve.` },
    ];
  } else if (isTrade) {
    modeLabel = "Commercial Trade & Supply Chain";
    const meansList = [
      `${itemTitle} ensures businesses and institutional buyers receive verified specification consistency, reliable sourcing channels, and predictable logistics across domestic and global corridors.`,
      `${itemTitle} within ${sub.title} centres on verified quality grades, transparent commercial documentation, and multi-tier vendor reliability.`,
      `${itemTitle} connects qualified manufacturers with downstream industrial, retail, and institutional buyers through disciplined procurement oversight.`,
      `${itemTitle} strengthens industrial and consumer supply resilience by standardising vendor qualification, compliance paperwork, and dispatch tracking.`,
    ];
    const offersList = [
      `Under ${div.title}, Scavex coordinates end-to-end ${itemTitle.toLowerCase()}—spanning supplier vetting, specification verification, export/import documentation, and timely delivery milestones.`,
      `Division ${div.number} manages structured procurement, wholesale distribution, and domestic/export logistics for ${itemTitle.toLowerCase()} under transparent commercial terms.`,
      `Our trade desk handles source audits, batch-grade checks, GST/customs filings, and recurring replenishment schedules tailored to ${itemTitle.toLowerCase()}.`,
      `Scavex delivers single-point commercial coordination for ${itemTitle.toLowerCase()}, linking domestic enterprises and global partners efficiently.`,
    ];
    whatItMeans = meansList[variant];
    whatScavexOffers = offersList[variant];
    processSteps = [
      { stage: "01", title: "Requirement Spec", desc: `Locking exact technical grades, volume tiers, packaging norms, and delivery windows for ${itemTitle.toLowerCase()}.` },
      { stage: "02", title: "Source Qualification", desc: `Auditing vetted domestic producers or international manufacturers against commercial & statutory standards.` },
      { stage: "03", title: "Compliance & Dispatch", desc: `Managing commercial invoices, customs/GST documentation, pre-dispatch inspection, and freight.` },
      { stage: "04", title: "Replenishment Continuity", desc: `Establishing recurring supply schedules and responsive post-delivery coordination.` },
    ];
  } else if (isManufacturing) {
    modeLabel = "Production & Engineering Delivery";
    const meansList = [
      `${itemTitle} turns raw concepts, engineering blueprints, or primary materials into dependable, market-ready output governed by systematic quality checkpoints.`,
      `${itemTitle} inside ${sub.title} applies structured technical standards, process supervision, and resource coordination from concept through commissioning.`,
      `${itemTitle} pairs specialist engineering methodologies with practical field execution so industrial and infrastructure mandates meet real-world benchmarks.`,
      `${itemTitle} coordinates certified equipment, skilled technical supervision, and documented compliance steps across every phase of execution.`,
    ];
    const offersList = [
      `Scavex executes and coordinates ${itemTitle.toLowerCase()} across ${sub.title}—integrating qualified specialists, structured workflow scheduling, safety compliance, and measurable deliverable sign-offs.`,
      `Division ${div.number} (${div.shortTitle}) deploys disciplined field coordination, OEM/partner alignment, and transparent progress tracking for ${itemTitle.toLowerCase()}.`,
      `Our operations team manages technical scoping, contractor/vendor mobilisation, environmental or statutory clearances, and final inspection for ${itemTitle.toLowerCase()}.`,
      `Clients engage Scavex for ${itemTitle.toLowerCase()} to unify fragmented engineering, supervision, and handover workflows under one accountable lead.`,
    ];
    whatItMeans = meansList[variant];
    whatScavexOffers = offersList[variant];
    processSteps = [
      { stage: "01", title: "Scope & Design", desc: `Defining production tolerances, bill of materials, and realistic milestone schedules.` },
      { stage: "02", title: "Resource Mobilisation", desc: `Aligning certified machinery, vetted raw materials, and specialist execution teams.` },
      { stage: "03", title: "Controlled Execution", desc: `Supervising active fabrication, processing, or build phases with transparent progress reporting.` },
      { stage: "04", title: "Quality Handover", desc: `Final inspection, testing verification, and structured commercial handover.` },
    ];
  } else if (isConsulting) {
    modeLabel = "Strategic & Professional Advisory";
    const meansList = [
      `${itemTitle} equips founders, executives, and institutions with structured external perspective, analytical clarity, and compliant execution roadmaps.`,
      `${itemTitle} within ${sub.title} transforms complex commercial, regulatory, or digital challenges into clear decision frameworks.`,
      `${itemTitle} brings disciplined domain research, stakeholder alignment, and practical implementation playbooks to high-stakes mandates.`,
      `${itemTitle} bridges strategic intent and measurable institutional action through structured advisory and documentation rigour.`,
    ];
    const offersList = [
      `Through Division ${div.number} (${div.shortTitle}), Scavex delivers ${itemTitle.toLowerCase()} backed by practical multi-industry field understanding—translating complex challenges into actionable next steps.`,
      `Our advisory practice handles diagnostic research, policy/market benchmarking, and phased roadmap execution for ${itemTitle.toLowerCase()}.`,
      `Scavex partners with leadership teams on ${itemTitle.toLowerCase()} to align budgets, statutory boundaries, and operational milestones transparently.`,
      `With direct coordination across allied Scavex divisions, we support ${itemTitle.toLowerCase()} from initial brief through operational rollout.`,
    ];
    whatItMeans = meansList[variant];
    whatScavexOffers = offersList[variant];
    processSteps = [
      { stage: "01", title: "Discovery Briefing", desc: `Mapping stakeholder goals, statutory boundaries, and operational constraints cleanly.` },
      { stage: "02", title: "Analytical Diagnostics", desc: `Conducting primary/secondary research and evaluating alternative execution options.` },
      { stage: "03", title: "Strategy Blueprint", desc: `Delivering plain-English recommendations, budget outlines, and milestone action plans.` },
      { stage: "04", title: "Implementation Support", desc: `Assisting coordination across internal departments, partners, or external agencies.` },
    ];
  } else {
    modeLabel = "Integrated Industry Capability";
    const meansList = [
      `${itemTitle} addresses specialised operational requirements inside ${sub.title}, ensuring clients access accountable execution without coordinating fragmented vendors.`,
      `${itemTitle} brings structured workflow planning, creative or technical oversight, and reliable commercial coordination to ${sub.title}.`,
      `${itemTitle} enables organisations and private clients to execute specialised ${sub.title.toLowerCase()} initiatives cleanly from inception to final delivery.`,
      `${itemTitle} delivers practical domain execution aligned with Scavex's standards of transparency, responsiveness, and multi-sector expertise.`,
    ];
    const offersList = [
      `Scavex Ventures manages ${itemTitle.toLowerCase()} inside Division ${div.number} with transparent commercial terms, clear domain supervision, and alignment to applicable Indian and international regulations.`,
      `Under ${div.shortTitle}, our specialists coordinate scheduling, resource allocation, creative/technical execution, and final review for ${itemTitle.toLowerCase()}.`,
      `Whether commissioned standalone or integrated across Scavex verticals, ${itemTitle.toLowerCase()} receives dedicated single-point project oversight.`,
      `Our ${sub.title} team pairs practical domain competence with accountable milestone tracking for every ${itemTitle.toLowerCase()} engagement.`,
    ];
    whatItMeans = meansList[variant];
    whatScavexOffers = offersList[variant];
    processSteps = [
      { stage: "01", title: "Needs Assessment", desc: `Evaluating practical scope, site or enterprise context, and target outcomes.` },
      { stage: "02", title: "Structured Planning", desc: `Selecting appropriate methodologies, compliance pathways, and resource budgets.` },
      { stage: "03", title: "Coordinated Delivery", desc: `Executing day-to-day tasks with named single-point Scavex accountability.` },
      { stage: "04", title: "Long-Term Value", desc: `Supporting ongoing optimisation, maintenance, or expansion across allied Scavex divisions.` },
    ];
  }

  const capVariants = [
    [
      `Dedicated ${itemTitle} scoping and technical/commercial feasibility evaluation`,
      `Structured coordination aligned with ${sub.title} operational benchmarks`,
      `Compliant documentation, vendor/partner vetting, and transparent reporting`,
      `Seamless integration with wider Scavex Ventures multi-division capabilities`,
    ],
    [
      `End-to-end mandate framing tailored specifically to ${itemTitle}`,
      `Direct specialist and resource scheduling under Division ${div.number} oversight`,
      `Statutory & industry-standard verification across every execution gate`,
      `Cross-functional access to allied engineering, legal, and trade desks`,
    ],
    [
      `Practical baseline assessment and risk mapping for ${itemTitle}`,
      `Disciplined execution milestones customised for ${sub.title} requirements`,
      `Transparent commercial terms paired with verified quality checkpoints`,
      `Scalable coordination supporting regional, national, and export rollouts`,
    ],
    [
      `Tailored strategic and operational blueprint for ${itemTitle}`,
      `Single-point Scavex accountability reducing multi-vendor friction`,
      `Audited partner networks and documentation readiness throughout delivery`,
      `Continuous post-handover alignment across complementary Scavex divisions`,
    ],
  ];
  const capabilities = capVariants[variant];

  const appVariants = [
    [
      `Enterprises seeking accountable single-point execution in ${itemTitle.toLowerCase()}`,
      `Growing projects across India and export corridors requiring ${sub.title.toLowerCase()} support`,
      `Institutional, industrial, or private clients needing compliant end-to-end delivery`,
    ],
    [
      `Organisations expanding or modernising operations involving ${itemTitle.toLowerCase()}`,
      `Commercial, civic, or private mandates combining ${sub.title.toLowerCase()} with allied Scavex capabilities`,
      `Buyers and partners prioritising documented quality, timelines, and statutory clarity`,
    ],
    [
      `Domestic and international stakeholders commissioning specialised ${itemTitle.toLowerCase()} programmes`,
      `Multi-stage ventures needing structured oversight inside ${div.shortTitle}`,
      `Teams seeking reliable long-term partnership across planning and operational execution`,
    ],
    [
      `Established companies and emerging ventures scaling initiatives in ${itemTitle.toLowerCase()}`,
      `Institutional buyers requiring transparent procurement or advisory in ${sub.title.toLowerCase()}`,
      `Projects that benefit from integrated Indian field coordination and multi-sector backing`,
    ],
  ];
  const applications = appVariants[variant];

  const summaryVariants = [
    `${itemTitle} delivered under ${sub.title} (${div.shortTitle}) — structured, transparent, and aligned to real commercial & regulatory standards.`,
    `Specialised ${itemTitle.toLowerCase()} capability within Division ${div.number} (${div.shortTitle}) for accountable real-world execution.`,
    `Structured ${itemTitle.toLowerCase()} solutions under ${sub.title}, backed by Scavex Ventures' multi-sector execution desk.`,
    `Practical ${itemTitle.toLowerCase()} coordination within ${sub.title} — uniting domain focus with transparent delivery.`,
  ];

  const visualMetrics = [
    { label: "Scope Clarity", val: 95, desc: `Structured requirements matrix before initiating ${itemTitle.toLowerCase()}.` },
    { label: "Regulatory Alignment", val: 100, desc: "Full compliance review matching applicable statutory frameworks." },
    { label: "Milestone Visibility", val: 90, desc: "Predictable multi-stage checkpoints and clear reporting." },
    { label: "Cross-Division Synergy", val: 85, desc: "Direct bridge to allied Scavex engineering, legal, or trading teams." },
  ];

  const faqs = [
    {
      q: `How do I initiate an enquiry for ${itemTitle} with Scavex Ventures?`,
      a: `You can contact our Udumalpet corporate desk directly via email at contact@scavex.in (mentioning "${itemTitle}" in your subject line) or call +91 93630 65266 during business hours for an initial scoping conversation.`,
    },
    {
      q: `How does ${itemTitle} connect to the rest of ${div.title}?`,
      a: `${itemTitle} sits inside the ${sub.title} subcategory of Division ${div.number}. Clients frequently pair it with sibling capabilities in ${sub.title} or allied divisions across Scavex Ventures for unified multi-disciplinary execution.`,
    },
    {
      q: `Are regulatory or statutory approvals handled transparently?`,
      a: `Yes. ${div.disclaimer}`,
    },
  ];

  return {
    number: `${div.number}.${subIdx + 1}.${itemIdx + 1}`,
    title: itemTitle,
    slug: itemSlug,
    url,
    canonicalUrl,
    modeLabel,
    image,
    secondaryImage,
    imageAlt: `${itemTitle} — ${div.title} | Scavex Ventures India Pvt Ltd`,
    summary: summaryVariants[variant],
    whatItMeans,
    whatScavexOffers,
    capabilities,
    applications,
    processSteps,
    visualMetrics,
    faqs,
  };
}

export const DIVISIONS = RAW_DIVISIONS.map((div) => {
  const divSlug = slugify(div.title);
  const divUrl = `/services/${divSlug}/index.html`;
  const subcategories = div.subcategories.map((sub, sIdx) => {
    const subSlug = slugify(sub.title);
    const subUrl = `/services/${divSlug}/${subSlug}/index.html`;
    const resolvedSubImg = SUB_IMAGE_OVERRIDES[`${div.number}:${subSlug}`] || sub.image || div.image;
    const usedInSub = new Set();
    const preMatched = sub.items.map((itemTitle) => matchAccurateDomainImage(div, sub, itemTitle, 0, resolvedSubImg));
    const reservedExactImgs = new Set(preMatched.filter((m) => m.exact).map((m) => m.img));
    const items = sub.items.map((itemTitle, iIdx) =>
      buildItemDetails(div, sub, itemTitle, iIdx, sIdx, resolvedSubImg, usedInSub, reservedExactImgs)
    );
    return {
      number: `${div.number}.${sIdx + 1}`,
      title: sub.title,
      slug: subSlug,
      url: subUrl,
      canonicalUrl: `https://scavex.in${subUrl}`,
      focus: sub.focus,
      summary: sub.focus,
      image: resolvedSubImg,
      imageAlt: `${sub.title} — ${div.title}`,
      overview: `${sub.title} represents a focused practice within Scavex's ${div.title} division (${div.number}). ${sub.focus} Every individual capability inside this subcategory operates with dedicated workflows, experienced oversight, and clear statutory compliance.`,
      whyItMatters: `Organisations engaging with ${sub.title.toLowerCase()} benefit from having specialised services arranged transparently under one accountable group—reducing vendor friction and preserving consistent quality across every deliverable.`,
      items,
    };
  });

  const allItems = subcategories.flatMap((s) => s.items);
  return {
    ...div,
    slug: divSlug,
    url: divUrl,
    canonicalUrl: `https://scavex.in${divUrl}`,
    groupLabel: GROUP_LABELS[div.group] || div.group,
    subcategories,
    totalSubcategories: subcategories.length,
    totalItems: allItems.length,
    totalServices: allItems.length,
  };
});

export const DIVISION_GROUPS = Object.entries(GROUP_LABELS).map(([id, label]) => ({
  id,
  label,
  divisions: DIVISIONS.filter((d) => d.group === id),
}));

export function getDivisionGroups() {
  return DIVISION_GROUPS.map((g) => g.label);
}

export const LEGACY_REDIRECTS = [
  { source: "/businesses", destination: "/index.html#what-we-offer" },
  { source: "/businesses/", destination: "/index.html#what-we-offer" },
  { source: "/businesses/index.html", destination: "/index.html#what-we-offer" },
  { source: "/industries", destination: "/index.html#what-we-offer" },
  { source: "/industries.html", destination: "/index.html#what-we-offer" },
  { source: "/industries/", destination: "/index.html#what-we-offer" },
  {
    source: "/businesses/corporate-consulting.html",
    destination: "/services/corporate-management-and-business-consultancy/index.html",
  },
  {
    source: "/businesses/maritime-engineering.html",
    destination: "/services/maritime-shipbuilding-and-marine-engineering/index.html",
  },
  {
    source: "/businesses/cinema-media.html",
    destination: "/services/film-cinema-and-entertainment/index.html",
  },
  {
    source: "/businesses/astrology-spirituality.html",
    destination: "/services/astrology-spirituality-and-wellness/index.html",
  },
  {
    source: "/businesses/political-public-affairs.html",
    destination: "/services/political-consulting-and-public-affairs/index.html",
  },
  {
    source: "/businesses/industrial-trading.html",
    destination: "/services/industrial-products-and-equipment/index.html",
  },
  {
    source: "/businesses/technology-financial.html",
    destination: "/services/cryptocurrency-and-blockchain-solutions/index.html",
  },
  {
    source: "/businesses/agriculture-animal-husbandry.html",
    destination: "/services/agriculture-fertilizers-and-organic-farming/index.html",
  },
  {
    source: "/businesses/infrastructure-real-estate.html",
    destination: "/services/real-estate-construction-and-infrastructure/index.html",
  },
  {
    source: "/businesses/environmental-management.html",
    destination: "/services/industrial-waste-management-and-recycling/index.html",
  },
  {
    source: "/businesses/social-development.html",
    destination: "/services/government-schemes-and-development-support/index.html",
  },
  {
    source: "/businesses/sports-yoga-wellness.html",
    destination: "/services/sports-yoga-and-wellness-management/index.html",
  },
];
