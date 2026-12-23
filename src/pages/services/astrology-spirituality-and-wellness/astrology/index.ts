import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/astrology-spirituality-and-wellness/astrology";

export function renderPage(): string {
  return renderSubcategoryDocument("astrology-spirituality-and-wellness", "astrology");
}
