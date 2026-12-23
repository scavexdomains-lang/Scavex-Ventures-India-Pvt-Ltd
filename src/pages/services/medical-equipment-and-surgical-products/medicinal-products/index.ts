import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/medical-equipment-and-surgical-products/medicinal-products";

export function renderPage(): string {
  return renderSubcategoryDocument("medical-equipment-and-surgical-products", "medicinal-products");
}
