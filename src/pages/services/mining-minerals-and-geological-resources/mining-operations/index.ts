import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/mining-minerals-and-geological-resources/mining-operations";

export function renderPage(): string {
  return renderSubcategoryDocument("mining-minerals-and-geological-resources", "mining-operations");
}
