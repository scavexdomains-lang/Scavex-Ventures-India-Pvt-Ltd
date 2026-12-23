import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/industrial-products-and-equipment/industrial-machinery/industrial-machinery";

export function renderPage(): string {
  return renderServiceDocument("industrial-products-and-equipment", "industrial-machinery", "industrial-machinery");
}
