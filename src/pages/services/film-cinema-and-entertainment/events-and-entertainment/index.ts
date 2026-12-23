import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/film-cinema-and-entertainment/events-and-entertainment";

export function renderPage(): string {
  return renderSubcategoryDocument("film-cinema-and-entertainment", "events-and-entertainment");
}
