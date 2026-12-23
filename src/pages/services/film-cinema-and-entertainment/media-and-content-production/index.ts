import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/film-cinema-and-entertainment/media-and-content-production";

export function renderPage(): string {
  return renderSubcategoryDocument("film-cinema-and-entertainment", "media-and-content-production");
}
