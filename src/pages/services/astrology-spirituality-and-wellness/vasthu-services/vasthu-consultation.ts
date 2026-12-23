import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/astrology-spirituality-and-wellness/vasthu-services/vasthu-consultation";

export function renderPage(): string {
  return renderServiceDocument("astrology-spirituality-and-wellness", "vasthu-services", "vasthu-consultation");
}
