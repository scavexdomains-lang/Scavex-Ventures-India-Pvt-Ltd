import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/metals-and-metal-products/non-ferrous-metals/non-ferrous-metal-products";

export function renderPage(): string {
  return renderServiceDocument("metals-and-metal-products", "non-ferrous-metals", "non-ferrous-metal-products");
}
