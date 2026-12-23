import { renderDivisionDocument } from "../../catalog-wrappers.js";

export const routePath = "/services/industrial-products-and-equipment";

export function renderPage(): string {
  return renderDivisionDocument("industrial-products-and-equipment");
}
