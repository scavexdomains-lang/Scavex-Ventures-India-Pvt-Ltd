// PART 2 — CORPORATE INFORMATION & BUSINESS CAPABILITIES (27–37)
// Intentionally separated from the 26 commercial divisions (/corporate/...)

import { slugify } from "./divisions-data.mjs";

const RAW_CORPORATE = [
  {
    number: "27",
    title: "Corporate Partnerships & Joint Ventures",
    shortTitle: "Partnerships & JVs",
    image: "/assets/images/about-corporate.jpg",
    summary:
      "Institutional frameworks for domestic alliances, profit-sharing collaborations, government partnerships, and international joint ventures.",
    intro:
      "Scavex Ventures structures transparent equity, strategic, and project-based collaborations with Indian industrial houses, global technology partners, and institutional bodies.",
    disclaimer:
      "All partnerships and joint ventures are governed by formal legal agreements, FDI/FEMA guidelines (where foreign participation exists), and Indian Contract Act provisions.",
    items: [
      "Business Partnerships",
      "Joint Ventures",
      "Profit-Sharing Partnerships",
      "Corporate Collaborations",
      "Government Partnerships",
      "International Partnerships",
    ],
  },
  {
    number: "28",
    title: "Business Acquisition & Corporate Expansion",
    shortTitle: "Acquisitions & Expansion",
    image: "/assets/images/hero/infrastructure.jpg",
    summary:
      "Corporate growth governance covering business acquisitions, goodwill and trademark transfers, asset integration, and structured expansion.",
    intro:
      "To scale capabilities sustainably across sectors, Scavex maintains legal and operational capacity to evaluate, acquire, integrate, and expand complementary enterprises, brands, and productive assets.",
    disclaimer:
      "Acquisitions, business takeovers, and trademark transfers follow formal due diligence, Companies Act approvals, and statutory filings.",
    items: [
      "Business Acquisition",
      "Business Takeovers",
      "Goodwill Acquisition",
      "Trademark Acquisition",
      "Asset Acquisition",
      "Corporate Integration",
      "Corporate Expansion",
    ],
  },
  {
    number: "29",
    title: "International Business Operations",
    shortTitle: "International Operations",
    image: "/assets/images/divisions/maritime.jpg",
    summary:
      "Cross-border corporate contracts, foreign technical collaboration, overseas branch registration, and global enterprise coordination.",
    intro:
      "Supporting cross-border trade, foreign OEM marine partnerships, and international digital platforms through clear technical collaboration agreements and overseas business establishment governance.",
    disclaimer:
      "Cross-border investments, overseas registrations, and foreign technical contracts operate strictly under FEMA, RBI overseas investment rules, and host-country laws.",
    items: [
      "International Business Agreements",
      "Foreign Corporate Collaboration",
      "Technical Assistance",
      "International Technical Partnerships",
      "Overseas Business Establishment",
      "International Company Registration",
      "Global Business Operations",
    ],
  },
  {
    number: "30",
    title: "Intellectual Property & Technology Rights",
    shortTitle: "IP & Technology Rights",
    image: "/assets/images/subcategories/sub-tech-consult.jpg",
    summary:
      "Stewardship of company patents, inventions, industrial manufacturing know-how, technology licensing, and statutory business concessions.",
    intro:
      "Protecting proprietary processes, brand trademarks, engineered workflows, and licensed industrial know-how across Scavex Ventures and partner ecosystems.",
    disclaimer:
      "Patents, trademarks, and concessions are registered and enforced strictly through appropriate Indian and international IP offices (CGPDTM / WIPO).",
    items: [
      "Patents",
      "Patent Rights",
      "Inventions",
      "Scientific & Technical Processes",
      "Manufacturing Know-How",
      "Technology Licensing",
      "Intellectual Property Rights",
      "Business Licences & Concessions",
    ],
  },
  {
    number: "31",
    title: "Corporate Finance & Banking",
    shortTitle: "Corporate Banking",
    image: "/assets/images/subcategories/sub-finance.jpg",
    summary:
      "Internal treasury and banking governance including commercial bills of exchange, bills of lading, promissory instruments, and bank accounts.",
    intro:
      "Foundational treasury operations supporting Scavex's industrial trade shipments, domestic invoicing, trade bills of lading, and institutional banking administration.",
    disclaimer:
      "These objects reflect Scavex Ventures' own corporate treasury and trade-instrument execution capability—distinct from licensed public banking or deposit-taking institutions.",
    items: [
      "Corporate Banking",
      "Financial Instruments",
      "Bills of Exchange",
      "Promissory Notes",
      "Bills of Lading",
      "Warrants & Debentures",
      "Negotiable Instruments",
      "Corporate Bank Accounts",
    ],
  },
  {
    number: "32",
    title: "Corporate Assets & Property Management",
    shortTitle: "Assets & Property",
    image: "/assets/images/subcategories/sub-realestate.jpg",
    summary:
      "Acquisition, holding, licensing, exchange, development, and lawful stewardship of corporate movable and immovable assets.",
    intro:
      "Responsible lifecycle stewardship over physical plants, corporate office spaces, equipment inventories, and strategic real assets owned or licensed by the company.",
    disclaimer:
      "All property transfers, mortgages, and leasing deeds execute through duly stamped and registered statutory instruments under Indian property laws.",
    items: [
      "Movable Property",
      "Immovable Property",
      "Property Acquisition",
      "Property Exchange",
      "Property Mortgage",
      "Property Licensing",
      "Asset Management",
      "Asset Development",
      "Asset Disposal",
    ],
  },
  {
    number: "33",
    title: "Institutional & Charitable Contributions",
    shortTitle: "Institutional Support",
    image: "/assets/images/divisions/social.jpg",
    summary:
      "Corporate contributions towards educational campuses, research institutions, scientific advancement, religious heritage, and public welfare trusts.",
    intro:
      "Alongside Scavex Uplift India Foundation, Scavex Ventures maintains corporate capacity to support educational institutions, scientific research, trusts, and public welfare causes.",
    disclaimer:
      "Institutional contributions and Foundation activities operate strictly under Companies Act CSR rules and Income Tax / Trust Act governance.",
    items: [
      "Educational Contributions",
      "Religious Contributions",
      "Charitable Contributions",
      "Scientific Contributions",
      "Public Welfare Contributions",
      "University & College Support",
      "Research Institution Support",
      "Trust & Society Support",
    ],
  },
  {
    number: "34",
    title: "Employee Welfare & Benefits",
    shortTitle: "Employee Welfare",
    image: "/assets/images/divisions/consulting.jpg",
    summary:
      "Dedicated corporate governance of provident funds, gratuity reserves, superannuation, allowances, bonuses, and employee wellbeing.",
    intro:
      "People remain the cornerstone of Scavex's execution quality. This governance area covers statutory social-security funds and structured compensation/retirement programmes for company personnel.",
    disclaimer:
      "Employee benefit trusts, EPF/ESI contributions, and gratuity disbursements strictly comply with Indian Labour Codes and EPFO rules.",
    items: [
      "Employee Pension Funds",
      "Superannuation Funds",
      "Provident Funds",
      "Gratuity Funds",
      "Employee Allowances",
      "Employee Bonuses",
      "Employee Benefits",
      "Retirement Benefits",
    ],
  },
  {
    number: "35",
    title: "Corporate Borrowing & Financial Guarantees",
    shortTitle: "Corporate Financing",
    image: "/assets/images/subcategories/sub-fin-facilitation.jpg",
    summary:
      "Corporate capital-raising capacity including bank credit lines, project financing, contract performance guarantees, and debenture governance.",
    intro:
      "Structured corporate borrowing and bank/contract guarantee capabilities required when executing capital-intensive industrial, marine, or civil infrastructure contracts.",
    disclaimer:
      "All corporate debt facilities, security charges, and performance guarantees are executed through board resolutions and ROC charge registrations with licensed lenders; Scavex does not operate public deposit or unlicensed retail lending schemes.",
    items: [
      "Corporate Borrowing",
      "Business Loans",
      "Credit Facilities",
      "Bonds & Debentures",
      "Secured Financing",
      "Unsecured Financing",
      "Asset-Based Financing",
      "Customer Lending",
      "Financial Guarantees",
      "Contract Performance Guarantees",
    ],
  },
  {
    number: "36",
    title: "Corporate Agency & Distribution Network",
    shortTitle: "Agency & Distribution",
    image: "/assets/images/divisions/industrial.jpg",
    summary:
      "Governance of authorised company agents, regional dealer networks, sub-agents, business managers, and commercial sales channels.",
    intro:
      "Framework for appointing, supporting, and auditing authorised distribution partners, agents, and regional managers representing Scavex products and commercial verticals.",
    disclaimer:
      "Agents, dealers, and commercial representatives operate solely against verified written agency mandates issued by Scavex Ventures India Pvt Ltd.",
    items: [
      "Business Agents",
      "Sub-Agents",
      "Dealer Network",
      "Business Managers",
      "Sales Representatives",
      "Product Distribution",
      "Business Representation",
    ],
  },
  {
    number: "37",
    title: "Global Branches & Establishments",
    shortTitle: "Branches & Offices",
    image: "/assets/images/about-corporate.jpg",
    summary:
      "Administration of Scavex headquarters in Tamil Nadu alongside domestic regional offices, international branches, and global expansion hubs.",
    intro:
      "Operational governance for establishing and scaling registered corporate offices, regional branch establishments across India, and overseas business offices supporting global clients.",
    disclaimer:
      "All domestic GST places of business and international branch/subsidiary establishments operate strictly under applicable corporate, municipal, and foreign registration statutes.",
    items: [
      "Domestic Branches",
      "International Branches",
      "Business Establishments",
      "Corporate Offices",
      "Overseas Offices",
      "Global Expansion",
    ],
  },
];

export const CORPORATE_CATEGORIES = RAW_CORPORATE.map((cap) => {
  const capSlug = slugify(cap.title);
  const capUrl = `/corporate/${capSlug}/index.html`;
  const items = cap.items.map((itemTitle, idx) => {
    const itemSlug = slugify(itemTitle);
    const url = `/corporate/${capSlug}/${itemSlug}.html`;
    return {
      number: `${cap.number}.${idx + 1}`,
      title: itemTitle,
      slug: itemSlug,
      url,
      canonicalUrl: `https://scavex.in${url}`,
      image: cap.image,
      imageAlt: `${itemTitle} — Corporate Governance | Scavex Ventures India Pvt Ltd`,
      summary: `${itemTitle} governance and institutional capability within ${cap.title} (Corporate Section ${cap.number}).`,
      whatItIs: `${itemTitle} forms an official corporate capability under Scavex Ventures India Private Limited's constitutional Memorandum & Corporate Governance structure (${cap.title}). Unlike commercial retail services, these capabilities empower how the company forms alliances, safeguards assets, executes cross-border contracts, and upholds statutory obligations.`,
      governanceScope: [
        `Board-overseen authorisation, documentation, and statutory compliance for ${itemTitle.toLowerCase()}`,
        `Transparent record-keeping under Companies Act, 2013, GST, FEMA, and Indian Contract Law`,
        `Cross-division institutional support for Scavex's 26 active commercial divisions`,
        `Formal counterparty due diligence prior to executing agreements or commitments`,
      ],
      relevanceList: [
        `Supports institutional counterparties evaluating Scavex Ventures' corporate governance readiness`,
        `Clarifies legal scope for vendors, banks, joint-venture partners, and overseas collaborators`,
        `Keeps statutory corporate administration strictly separated from customer-facing commercial offerings`,
      ],
    };
  });

  return {
    ...cap,
    slug: capSlug,
    url: capUrl,
    canonicalUrl: `https://scavex.in${capUrl}`,
    items,
    totalItems: items.length,
  };
});
