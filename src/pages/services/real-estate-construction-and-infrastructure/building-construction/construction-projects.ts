import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/real-estate-construction-and-infrastructure/building-construction/construction-projects";

export function renderPage(): string {
  return renderServiceDocument("real-estate-construction-and-infrastructure", "building-construction", "construction-projects");
}
