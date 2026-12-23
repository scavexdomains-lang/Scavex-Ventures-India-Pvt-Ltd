import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/agriculture-fertilizers-and-organic-farming/organic-farming/agricultural-product-trading";

export function renderPage(): string {
  return renderServiceDocument("agriculture-fertilizers-and-organic-farming", "organic-farming", "agricultural-product-trading");
}
