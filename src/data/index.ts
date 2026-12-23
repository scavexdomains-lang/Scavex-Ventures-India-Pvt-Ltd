import { COMPANY, CATEGORIES } from "../../scripts/catalog.mjs";
import { DIVISIONS, DIVISION_GROUPS, getDivisionGroups } from "../../scripts/divisions-data.mjs";
import { CORPORATE_CATEGORIES } from "../../scripts/corporate-data.mjs";
import {
  renderPillHeading,
  renderServicesDirectoryPage,
  renderDivisionPage,
  renderSubcategoryPage,
  renderServiceDetailPage,
  renderCorporateHubPage,
  renderCorporateCategoryPage,
  renderCorporateItemPage,
} from "../../scripts/page-renderers.mjs";
import {
  CORE_BRAND_KEYWORDS,
  JOSIYAR_KEYWORDS,
  FOUNDATION_KEYWORDS,
  ARCHITECTURE_KEYWORDS,
  DIVISION_KEYWORDS,
  ALL_SEO_KEYWORDS,
  getDivisionKeywordList,
} from "../../scripts/seo-keywords.mjs";
import {
  FOUNDER_NAME_VARIANTS,
  FOUNDER_CLUSTER_1_NAMES,
  FOUNDER_CLUSTER_2_SCAVEX,
  FOUNDER_CLUSTER_3_GEOGRAPHY,
  FOUNDER_CLUSTER_4_SCALE,
  FOUNDER_CLUSTER_5_INITIATIVES,
  FOUNDER_CLUSTER_7_KNOWLEDGE,
  ALL_FOUNDER_KEYWORDS,
} from "../../scripts/founder-entity-keywords.mjs";

export {
  COMPANY,
  CATEGORIES,
  DIVISIONS,
  DIVISION_GROUPS,
  getDivisionGroups,
  CORPORATE_CATEGORIES,
  renderPillHeading,
  renderServicesDirectoryPage,
  renderDivisionPage,
  renderSubcategoryPage,
  renderServiceDetailPage,
  renderCorporateHubPage,
  renderCorporateCategoryPage,
  renderCorporateItemPage,
  CORE_BRAND_KEYWORDS,
  JOSIYAR_KEYWORDS,
  FOUNDATION_KEYWORDS,
  ARCHITECTURE_KEYWORDS,
  DIVISION_KEYWORDS,
  ALL_SEO_KEYWORDS,
  getDivisionKeywordList,
  FOUNDER_NAME_VARIANTS,
  FOUNDER_CLUSTER_1_NAMES,
  FOUNDER_CLUSTER_2_SCAVEX,
  FOUNDER_CLUSTER_3_GEOGRAPHY,
  FOUNDER_CLUSTER_4_SCALE,
  FOUNDER_CLUSTER_5_INITIATIVES,
  FOUNDER_CLUSTER_7_KNOWLEDGE,
  ALL_FOUNDER_KEYWORDS,
};

export const TOTAL_SUBCATEGORIES = DIVISIONS.reduce((acc, d) => acc + d.subcategories.length, 0);
export const TOTAL_SERVICE_PAGES = DIVISIONS.reduce((acc, d) => acc + d.totalServices, 0);
export const TOTAL_CORPORATE_PAGES = CORPORATE_CATEGORIES.reduce((acc, c) => acc + c.totalItems, 0);
