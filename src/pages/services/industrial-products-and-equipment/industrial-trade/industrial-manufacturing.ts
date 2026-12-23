import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/industrial-products-and-equipment/industrial-trade/industrial-manufacturing";

export function renderPage(): string {
  return renderServiceDocument("industrial-products-and-equipment", "industrial-trade", "industrial-manufacturing");
}
