import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/sports-yoga-and-wellness-management/health-and-wellness-products/wellness-products";

export function renderPage(): string {
  return renderServiceDocument("sports-yoga-and-wellness-management", "health-and-wellness-products", "wellness-products");
}
