import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/medical-equipment-and-surgical-products/medical-equipment/medical-devices";

export function renderPage(): string {
  return renderServiceDocument("medical-equipment-and-surgical-products", "medical-equipment", "medical-devices");
}
