import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/real-estate-construction-and-infrastructure/real-estate";

export function renderPage(): string {
  return renderSubcategoryDocument("real-estate-construction-and-infrastructure", "real-estate");
}
