import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/metals-and-metal-products/non-ferrous-metals";

export function renderPage(): string {
  return renderSubcategoryDocument("metals-and-metal-products", "non-ferrous-metals");
}
