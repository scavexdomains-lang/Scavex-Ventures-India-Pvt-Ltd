import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/mining-minerals-and-geological-resources/mineral-exploration";

export function renderPage(): string {
  return renderSubcategoryDocument("mining-minerals-and-geological-resources", "mineral-exploration");
}
