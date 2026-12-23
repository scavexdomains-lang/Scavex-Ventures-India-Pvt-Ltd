import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/electronics-and-technology-products/electronic-devices";

export function renderPage(): string {
  return renderSubcategoryDocument("electronics-and-technology-products", "electronic-devices");
}
