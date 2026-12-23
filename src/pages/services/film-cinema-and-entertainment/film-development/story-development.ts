import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/film-cinema-and-entertainment/film-development/story-development";

export function renderPage(): string {
  return renderServiceDocument("film-cinema-and-entertainment", "film-development", "story-development");
}
