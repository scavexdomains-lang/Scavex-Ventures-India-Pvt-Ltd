import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/film-cinema-and-entertainment/events-and-entertainment/entertainment-events";

export function renderPage(): string {
  return renderServiceDocument("film-cinema-and-entertainment", "events-and-entertainment", "entertainment-events");
}
