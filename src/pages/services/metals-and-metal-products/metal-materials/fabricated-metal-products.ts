import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/metals-and-metal-products/metal-materials/fabricated-metal-products";

export function renderPage(): string {
  return renderServiceDocument("metals-and-metal-products", "metal-materials", "fabricated-metal-products");
}
