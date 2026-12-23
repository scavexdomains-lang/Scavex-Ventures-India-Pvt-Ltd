import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/agriculture-fertilizers-and-organic-farming/agricultural-solutions";

export function renderPage(): string {
  return renderSubcategoryDocument("agriculture-fertilizers-and-organic-farming", "agricultural-solutions");
}
