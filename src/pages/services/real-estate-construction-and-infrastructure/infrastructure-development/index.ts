import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/real-estate-construction-and-infrastructure/infrastructure-development";

export function renderPage(): string {
  return renderSubcategoryDocument("real-estate-construction-and-infrastructure", "infrastructure-development");
}
