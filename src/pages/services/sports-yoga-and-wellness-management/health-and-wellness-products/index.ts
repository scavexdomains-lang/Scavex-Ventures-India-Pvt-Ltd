import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/sports-yoga-and-wellness-management/health-and-wellness-products";

export function renderPage(): string {
  return renderSubcategoryDocument("sports-yoga-and-wellness-management", "health-and-wellness-products");
}
