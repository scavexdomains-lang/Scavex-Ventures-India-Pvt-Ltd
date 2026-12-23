import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/astrology-spirituality-and-wellness/numerology-and-palmistry/palmistry";

export function renderPage(): string {
  return renderServiceDocument("astrology-spirituality-and-wellness", "numerology-and-palmistry", "palmistry");
}
