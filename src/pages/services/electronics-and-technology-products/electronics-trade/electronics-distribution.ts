import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/electronics-and-technology-products/electronics-trade/electronics-distribution";

export function renderPage(): string {
  return renderServiceDocument("electronics-and-technology-products", "electronics-trade", "electronics-distribution");
}
