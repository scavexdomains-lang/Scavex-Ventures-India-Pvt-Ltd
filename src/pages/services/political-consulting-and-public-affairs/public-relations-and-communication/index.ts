import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/political-consulting-and-public-affairs/public-relations-and-communication";

export function renderPage(): string {
  return renderSubcategoryDocument("political-consulting-and-public-affairs", "public-relations-and-communication");
}
