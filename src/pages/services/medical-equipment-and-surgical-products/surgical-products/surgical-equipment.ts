import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/medical-equipment-and-surgical-products/surgical-products/surgical-equipment";

export function renderPage(): string {
  return renderServiceDocument("medical-equipment-and-surgical-products", "surgical-products", "surgical-equipment");
}
