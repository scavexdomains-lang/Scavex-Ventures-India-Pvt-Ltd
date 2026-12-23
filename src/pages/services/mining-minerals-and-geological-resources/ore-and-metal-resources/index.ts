import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/mining-minerals-and-geological-resources/ore-and-metal-resources";

export function renderPage(): string {
  return renderSubcategoryDocument("mining-minerals-and-geological-resources", "ore-and-metal-resources");
}
