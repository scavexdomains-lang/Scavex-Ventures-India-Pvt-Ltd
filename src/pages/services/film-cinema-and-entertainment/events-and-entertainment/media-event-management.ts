import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/film-cinema-and-entertainment/events-and-entertainment/media-event-management";

export function renderPage(): string {
  return renderServiceDocument("film-cinema-and-entertainment", "events-and-entertainment", "media-event-management");
}
