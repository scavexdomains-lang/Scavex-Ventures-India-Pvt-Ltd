import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/film-cinema-and-entertainment/film-production/motion-picture-production";

export function renderPage(): string {
  return renderServiceDocument("film-cinema-and-entertainment", "film-production", "motion-picture-production");
}
