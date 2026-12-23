import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/film-cinema-and-entertainment/cinema-infrastructure";

export function renderPage(): string {
  return renderSubcategoryDocument("film-cinema-and-entertainment", "cinema-infrastructure");
}
