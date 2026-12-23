import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/real-estate-construction-and-infrastructure/real-estate/property-development";

export function renderPage(): string {
  return renderServiceDocument("real-estate-construction-and-infrastructure", "real-estate", "property-development");
}
