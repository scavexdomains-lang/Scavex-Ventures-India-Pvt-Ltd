import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/film-cinema-and-entertainment/film-production/film-project-development";

export function renderPage(): string {
  return renderServiceDocument("film-cinema-and-entertainment", "film-production", "film-project-development");
}
