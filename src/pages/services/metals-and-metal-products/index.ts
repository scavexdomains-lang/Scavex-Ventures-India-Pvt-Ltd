import { renderDivisionDocument } from "../../catalog-wrappers.js";

export const routePath = "/services/metals-and-metal-products";

export function renderPage(): string {
  return renderDivisionDocument("metals-and-metal-products");
}
