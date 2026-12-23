import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/astrology-spirituality-and-wellness/numerology-and-palmistry/numerology";

export function renderPage(): string {
  return renderServiceDocument("astrology-spirituality-and-wellness", "numerology-and-palmistry", "numerology");
}
