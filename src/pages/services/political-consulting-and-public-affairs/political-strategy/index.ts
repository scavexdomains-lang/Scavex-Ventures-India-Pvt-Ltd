import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/political-consulting-and-public-affairs/political-strategy";

export function renderPage(): string {
  return renderSubcategoryDocument("political-consulting-and-public-affairs", "political-strategy");
}
