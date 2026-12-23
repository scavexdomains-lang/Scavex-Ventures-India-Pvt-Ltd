import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/metals-and-metal-products/ferrous-metals";

export function renderPage(): string {
  return renderSubcategoryDocument("metals-and-metal-products", "ferrous-metals");
}
