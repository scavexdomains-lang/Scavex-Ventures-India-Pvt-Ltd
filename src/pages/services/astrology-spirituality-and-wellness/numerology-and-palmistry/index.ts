import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/astrology-spirituality-and-wellness/numerology-and-palmistry";

export function renderPage(): string {
  return renderSubcategoryDocument("astrology-spirituality-and-wellness", "numerology-and-palmistry");
}
