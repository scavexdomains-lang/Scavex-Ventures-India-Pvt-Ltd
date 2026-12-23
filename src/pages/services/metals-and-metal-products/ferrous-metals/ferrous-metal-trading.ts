import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/metals-and-metal-products/ferrous-metals/ferrous-metal-trading";

export function renderPage(): string {
  return renderServiceDocument("metals-and-metal-products", "ferrous-metals", "ferrous-metal-trading");
}
