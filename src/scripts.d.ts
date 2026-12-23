declare module "*scripts/catalog.mjs" {
  export const COMPANY: import("./types.js").CompanyInfo;
  export const CATEGORIES: Array<{ number: string; slug: string; title: string }>;
}

declare module "*scripts/divisions-data.mjs" {
  export const DIVISIONS: import("./types.js").Division[];
  export const DIVISION_GROUPS: import("./types.js").DivisionGroup[];
  export function getDivisionGroups(): string[];
  export function slugify(text: string): string;
}

declare module "*scripts/corporate-data.mjs" {
  export const CORPORATE_CATEGORIES: import("./types.js").CorporateCategory[];
}

declare module "*scripts/page-renderers.mjs" {
  export function renderPillHeading(opts: { title: string; actionHref?: string; icon?: string }): string;
  export function renderServicesDirectoryPage(
    allDivisions: import("./types.js").Division[],
    mainGridHtml: string,
  ): string;
  export function renderDivisionPage(
    div: import("./types.js").Division,
    allDivs: import("./types.js").Division[],
  ): string;
  export function renderSubcategoryPage(
    div: import("./types.js").Division,
    sub: import("./types.js").Subcategory,
  ): string;
  export function renderServiceDetailPage(
    div: import("./types.js").Division,
    sub: import("./types.js").Subcategory,
    item: import("./types.js").ServiceItem,
    itemIdx?: number,
  ): string;
  export function renderCorporateHubPage(
    corporateCategories: import("./types.js").CorporateCategory[],
  ): string;
  export function renderCorporateCategoryPage(
    cap: import("./types.js").CorporateCategory,
    corporateCategories: import("./types.js").CorporateCategory[],
  ): string;
  export function renderCorporateItemPage(
    cap: import("./types.js").CorporateCategory,
    item: import("./types.js").CorporateItem,
  ): string;
}

declare module "*scripts/seo-keywords.mjs" {
  export const CORE_BRAND_KEYWORDS: string[];
  export const JOSIYAR_KEYWORDS: string[];
  export const FOUNDATION_KEYWORDS: string[];
  export const ARCHITECTURE_KEYWORDS: string[];
  export const DIVISION_KEYWORDS: Record<string, string[]>;
  export const ALL_SEO_KEYWORDS: string[];
  export function getDivisionKeywordList(divNumber: string): string[];
}

declare module "*scripts/founder-entity-keywords.mjs" {
  export const FOUNDER_NAME_VARIANTS: string[];
  export const FOUNDER_CLUSTER_1_NAMES: string[];
  export const FOUNDER_CLUSTER_2_SCAVEX: string[];
  export const FOUNDER_CLUSTER_3_GEOGRAPHY: string[];
  export const FOUNDER_CLUSTER_4_SCALE: string[];
  export const FOUNDER_CLUSTER_5_INITIATIVES: string[];
  export const FOUNDER_CLUSTER_6_DIVISIONS: string[];
  export const FOUNDER_CLUSTER_7_KNOWLEDGE: string[];
  export const FOUNDER_CLUSTER_8_AEO_QUERIES: string[];
  export const ALL_FOUNDER_KEYWORDS: string[];
}
