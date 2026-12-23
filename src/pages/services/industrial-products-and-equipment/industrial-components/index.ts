import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/industrial-products-and-equipment/industrial-components";

export function renderPage(): string {
  return renderSubcategoryDocument("industrial-products-and-equipment", "industrial-components");
}
