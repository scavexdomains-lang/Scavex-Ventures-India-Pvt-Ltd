import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/textile-industry-and-textile-machinery/textile-products/garments";

export function renderPage(): string {
  return renderServiceDocument("textile-industry-and-textile-machinery", "textile-products", "garments");
}
