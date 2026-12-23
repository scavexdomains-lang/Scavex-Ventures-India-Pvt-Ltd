import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/film-cinema-and-entertainment/film-distribution-and-exhibition";

export function renderPage(): string {
  return renderSubcategoryDocument("film-cinema-and-entertainment", "film-distribution-and-exhibition");
}
