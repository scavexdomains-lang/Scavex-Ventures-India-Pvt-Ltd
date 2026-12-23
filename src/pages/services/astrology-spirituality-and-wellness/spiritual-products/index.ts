import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/astrology-spirituality-and-wellness/spiritual-products";

export function renderPage(): string {
  return renderSubcategoryDocument("astrology-spirituality-and-wellness", "spiritual-products");
}
