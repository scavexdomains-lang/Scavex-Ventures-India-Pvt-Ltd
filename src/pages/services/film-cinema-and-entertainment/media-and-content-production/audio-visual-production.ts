import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/film-cinema-and-entertainment/media-and-content-production/audio-visual-production";

export function renderPage(): string {
  return renderServiceDocument("film-cinema-and-entertainment", "media-and-content-production", "audio-visual-production");
}
