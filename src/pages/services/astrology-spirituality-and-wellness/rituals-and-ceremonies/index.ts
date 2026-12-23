import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/astrology-spirituality-and-wellness/rituals-and-ceremonies";

export function renderPage(): string {
  return renderSubcategoryDocument("astrology-spirituality-and-wellness", "rituals-and-ceremonies");
}
