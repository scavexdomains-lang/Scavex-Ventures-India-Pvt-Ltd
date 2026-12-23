import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/textile-industry-and-textile-machinery/textile-trade-and-distribution";

export function renderPage(): string {
  return renderSubcategoryDocument("textile-industry-and-textile-machinery", "textile-trade-and-distribution");
}
