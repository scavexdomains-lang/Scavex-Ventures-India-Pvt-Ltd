import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/medical-equipment-and-surgical-products/medical-equipment";

export function renderPage(): string {
  return renderSubcategoryDocument("medical-equipment-and-surgical-products", "medical-equipment");
}
