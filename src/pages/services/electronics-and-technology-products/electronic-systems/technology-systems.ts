import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/electronics-and-technology-products/electronic-systems/technology-systems";

export function renderPage(): string {
  return renderServiceDocument("electronics-and-technology-products", "electronic-systems", "technology-systems");
}
