import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/metals-and-metal-products/metal-industry-trade/metal-buying-and-selling";

export function renderPage(): string {
  return renderServiceDocument("metals-and-metal-products", "metal-industry-trade", "metal-buying-and-selling");
}
