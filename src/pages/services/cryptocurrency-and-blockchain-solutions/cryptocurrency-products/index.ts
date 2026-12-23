import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/cryptocurrency-and-blockchain-solutions/cryptocurrency-products";

export function renderPage(): string {
  return renderSubcategoryDocument("cryptocurrency-and-blockchain-solutions", "cryptocurrency-products");
}
