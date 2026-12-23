import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/textile-industry-and-textile-machinery/textile-trade-and-distribution/textile-import-and-export";

export function renderPage(): string {
  return renderServiceDocument("textile-industry-and-textile-machinery", "textile-trade-and-distribution", "textile-import-and-export");
}
