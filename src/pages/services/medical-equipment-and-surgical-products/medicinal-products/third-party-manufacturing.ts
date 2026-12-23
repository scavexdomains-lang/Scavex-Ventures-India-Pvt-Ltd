import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/medical-equipment-and-surgical-products/medicinal-products/third-party-manufacturing";

export function renderPage(): string {
  return renderServiceDocument("medical-equipment-and-surgical-products", "medicinal-products", "third-party-manufacturing");
}
