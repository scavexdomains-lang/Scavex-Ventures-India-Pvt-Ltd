import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/film-cinema-and-entertainment/media-and-content-production/digital-content-creation";

export function renderPage(): string {
  return renderServiceDocument("film-cinema-and-entertainment", "media-and-content-production", "digital-content-creation");
}
