import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/industrial-products-and-equipment/industrial-components/industrial-spare-parts";

export function renderPage(): string {
  return renderServiceDocument("industrial-products-and-equipment", "industrial-components", "industrial-spare-parts");
}
