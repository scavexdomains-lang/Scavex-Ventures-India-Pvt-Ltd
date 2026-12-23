import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/industrial-products-and-equipment/industrial-trade";

export function renderPage(): string {
  return renderSubcategoryDocument("industrial-products-and-equipment", "industrial-trade");
}
