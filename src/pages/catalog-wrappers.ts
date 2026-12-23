import {
  ARCHITECTURE_KEYWORDS,
  COMPANY,
  CORE_BRAND_KEYWORDS,
  CORPORATE_CATEGORIES,
  DIVISIONS,
  getDivisionKeywordList,
  renderCorporateCategoryPage,
  renderCorporateHubPage,
  renderCorporateItemPage,
  renderDivisionPage,
  renderServiceDetailPage,
  renderServicesDirectoryPage,
  renderSubcategoryPage,
  TOTAL_SERVICE_PAGES,
  TOTAL_SUBCATEGORIES,
} from "../data/index.js";
import { renderDocument, renderHomeMainServicesSection } from "../layout/document.js";

const AREA_SERVED = ["Udumalpet", "Coimbatore", "Tamil Nadu", "India", "Worldwide"];

export function renderServicesHubDocument(): string {
  return renderDocument({
    title: `All 26 Business Divisions & ${TOTAL_SERVICE_PAGES} Services | ${COMPANY.name}`,
    description: `Complete services directory for ${COMPANY.name} across ${DIVISIONS.length} business divisions, ${TOTAL_SUBCATEGORIES} subcategories, and ${TOTAL_SERVICE_PAGES} specialist services.`,
    keywords: [...CORE_BRAND_KEYWORDS, ...ARCHITECTURE_KEYWORDS].join(", "),
    ogImage: "/assets/images/divisions/consulting.jpg",
    canonicalPath: "/services",
    activePath: "/services",
    bodyHtml: renderServicesDirectoryPage(DIVISIONS, renderHomeMainServicesSection()),
    jsonLd: {
      "@type": "CollectionPage",
      name: `All Business Services — ${COMPANY.name}`,
      url: "https://scavex.in/services",
      description: `Comprehensive directory covering ${DIVISIONS.length} commercial business divisions and ${TOTAL_SERVICE_PAGES} services.`,
      mainEntity: {
        "@type": "OfferCatalog",
        name: "Scavex Ventures 26 Business Divisions",
        numberOfItems: TOTAL_SERVICE_PAGES,
      },
    },
  });
}

export function renderDivisionDocument(divSlug: string): string {
  const div = DIVISIONS.find((d) => d.slug === divSlug);
  if (!div) throw new Error(`Division not found: ${divSlug}`);
  const divKw = getDivisionKeywordList(div.number);
  const canonicalPath = `/services/${div.slug}`;

  return renderDocument({
    title: `${div.title} | Division ${div.number} | ${COMPANY.shortName}`,
    description: `${div.summary} Explore all ${div.subcategories.length} subcategories under ${div.title} at Scavex Ventures India Pvt Ltd.`,
    keywords: [div.title, div.shortTitle, ...div.subcategories.map((s) => s.title), ...divKw].join(", "),
    ogImage: div.image,
    canonicalPath,
    activePath: canonicalPath,
    bodyHtml: renderDivisionPage(div, DIVISIONS),
    jsonLd: {
      "@type": "Service",
      name: div.title,
      serviceType: div.groupLabel,
      keywords: divKw.join(", "),
      description: div.summary,
      url: `https://scavex.in${canonicalPath}`,
      provider: { "@id": "https://scavex.in/#organization" },
      areaServed: AREA_SERVED,
    },
  });
}

export function renderSubcategoryDocument(divSlug: string, subSlug: string): string {
  const div = DIVISIONS.find((d) => d.slug === divSlug);
  const sub = div?.subcategories.find((s) => s.slug === subSlug);
  if (!div || !sub) throw new Error(`Subcategory not found: ${divSlug}/${subSlug}`);
  const divKw = getDivisionKeywordList(div.number);
  const canonicalPath = `/services/${div.slug}/${sub.slug}`;
  const summaryText = sub.overview || sub.focus;

  return renderDocument({
    title: `${sub.title} | ${div.shortTitle} | ${COMPANY.shortName}`,
    description: `${summaryText} Access ${sub.items.length} detailed specialist service pages inside ${sub.title}.`,
    keywords: [sub.title, div.shortTitle, ...sub.items.map((i) => i.title), ...divKw].join(", "),
    ogImage: sub.image || div.image,
    canonicalPath,
    activePath: canonicalPath,
    bodyHtml: renderSubcategoryPage(div, sub),
    jsonLd: {
      "@type": "Service",
      name: sub.title,
      serviceType: div.title,
      keywords: divKw.join(", "),
      description: summaryText,
      url: `https://scavex.in${canonicalPath}`,
      provider: { "@id": "https://scavex.in/#organization" },
      areaServed: AREA_SERVED,
    },
  });
}

export function renderServiceDocument(divSlug: string, subSlug: string, itemSlug: string): string {
  const div = DIVISIONS.find((d) => d.slug === divSlug);
  const sub = div?.subcategories.find((s) => s.slug === subSlug);
  const idx = sub?.items.findIndex((i) => i.slug === itemSlug) ?? -1;
  if (!div || !sub || idx < 0) throw new Error(`Service not found: ${divSlug}/${subSlug}/${itemSlug}`);
  const item = sub.items[idx];
  const divKw = getDivisionKeywordList(div.number);
  const canonicalPath = `/services/${div.slug}/${sub.slug}/${item.slug}`;

  const itemFaqJsonLd =
    Array.isArray(item.faqs) && item.faqs.length > 0
      ? {
          "@type": "FAQPage",
          mainEntity: item.faqs.map((fq) => ({
            "@type": "Question",
            name: fq.q,
            acceptedAnswer: { "@type": "Answer", text: fq.a },
          })),
        }
      : null;

  return renderDocument({
    title: `${item.title} | ${sub.title} | ${COMPANY.shortName}`,
    description: item.summary,
    keywords: [item.title, sub.title, div.title, item.modeLabel, ...divKw].join(", "),
    ogImage: item.image || sub.image || div.image,
    canonicalPath,
    activePath: canonicalPath,
    bodyHtml: renderServiceDetailPage(div, sub, item, idx),
    jsonLd: [
      {
        "@type": "Service",
        name: item.title,
        serviceType: sub.title,
        category: div.title,
        keywords: divKw.join(", "),
        description: item.whatItMeans,
        url: `https://scavex.in${canonicalPath}`,
        provider: { "@id": "https://scavex.in/#organization" },
        areaServed: AREA_SERVED,
      },
      itemFaqJsonLd,
    ],
  });
}

export function renderCorporateHubDocument(): string {
  return renderDocument({
    title: `Corporate Capabilities & Governance (Pillars 27–37) | ${COMPANY.name}`,
    description:
      "Institutional governance, joint ventures, corporate banking, asset ownership, IP, M&A, CSR, legal compliance, and global branch capabilities of Scavex Ventures India Private Limited.",
    keywords: [
      "Scavex 11 corporate governance pillars",
      "Scavex governance charter",
      "corporate management consulting",
      "organizational governance India",
      "board governance frameworks",
      ...CORE_BRAND_KEYWORDS,
      ...ARCHITECTURE_KEYWORDS,
    ].join(", "),
    ogImage: "/assets/images/about-corporate.jpg",
    canonicalPath: "/corporate",
    activePath: "/corporate",
    jsonLd: {
      "@type": "CollectionPage",
      name: `Corporate Governance & Capabilities (27–37) — ${COMPANY.name}`,
      url: "https://scavex.in/corporate",
    },
    bodyHtml: renderCorporateHubPage(CORPORATE_CATEGORIES),
  });
}

export function renderCorporateCategoryDocument(catSlug: string): string {
  const cat = CORPORATE_CATEGORIES.find((c) => c.slug === catSlug);
  if (!cat) throw new Error(`Corporate category not found: ${catSlug}`);
  const canonicalPath = `/corporate/${cat.slug}`;

  return renderDocument({
    title: `${cat.title} | Corporate Pillar ${cat.number} | ${COMPANY.shortName}`,
    description: cat.summary,
    keywords: [
      cat.title,
      ...cat.items.map((i) => i.title),
      "Scavex 11 corporate governance pillars",
      "Scavex governance charter",
      ...CORE_BRAND_KEYWORDS,
    ].join(", "),
    ogImage: cat.image,
    canonicalPath,
    activePath: canonicalPath,
    bodyHtml: renderCorporateCategoryPage(cat, CORPORATE_CATEGORIES),
  });
}

export function renderCorporateItemDocument(catSlug: string, itemSlug: string): string {
  const cat = CORPORATE_CATEGORIES.find((c) => c.slug === catSlug);
  const item = cat?.items.find((i) => i.slug === itemSlug);
  if (!cat || !item) throw new Error(`Corporate item not found: ${catSlug}/${itemSlug}`);
  const canonicalPath = `/corporate/${cat.slug}/${item.slug}`;

  return renderDocument({
    title: `${item.title} | ${cat.shortTitle} | ${COMPANY.shortName}`,
    description: item.summary,
    keywords: [
      item.title,
      cat.title,
      "Scavex 11 corporate governance pillars",
      "Scavex governance charter",
      ...CORE_BRAND_KEYWORDS,
    ].join(", "),
    ogImage: item.image || cat.image,
    canonicalPath,
    activePath: canonicalPath,
    bodyHtml: renderCorporateItemPage(cat, item),
  });
}
