import { renderDivisionDocument } from "../../catalog-wrappers.js";

export const routePath = "/services/medical-equipment-and-surgical-products";

export function renderPage(): string {
  return renderDivisionDocument("medical-equipment-and-surgical-products");
}
