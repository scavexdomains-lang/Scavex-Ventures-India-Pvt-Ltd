import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/textile-industry-and-textile-machinery/textile-machinery-services/machinery-leasing";

export function renderPage(): string {
  return renderServiceDocument("textile-industry-and-textile-machinery", "textile-machinery-services", "machinery-leasing");
}
