import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/medical-equipment-and-surgical-products/medicinal-products/medicinal-molecules";

export function renderPage(): string {
  return renderServiceDocument("medical-equipment-and-surgical-products", "medicinal-products", "medicinal-molecules");
}
