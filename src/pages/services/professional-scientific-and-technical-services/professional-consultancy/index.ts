import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/professional-scientific-and-technical-services/professional-consultancy";

export function renderPage(): string {
  return renderSubcategoryDocument("professional-scientific-and-technical-services", "professional-consultancy");
}
