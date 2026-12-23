import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/film-cinema-and-entertainment/media-and-content-production/entertainment-media-production";

export function renderPage(): string {
  return renderServiceDocument("film-cinema-and-entertainment", "media-and-content-production", "entertainment-media-production");
}
