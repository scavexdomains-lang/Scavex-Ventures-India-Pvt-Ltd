import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/medical-equipment-and-surgical-products/medical-trade/medical-product-distribution";

export function renderPage(): string {
  return renderServiceDocument("medical-equipment-and-surgical-products", "medical-trade", "medical-product-distribution");
}
