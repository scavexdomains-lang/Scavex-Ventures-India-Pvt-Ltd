import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/metals-and-metal-products/metal-materials";

export function renderPage(): string {
  return renderSubcategoryDocument("metals-and-metal-products", "metal-materials");
}
