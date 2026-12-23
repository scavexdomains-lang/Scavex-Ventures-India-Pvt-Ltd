import { renderDivisionDocument } from "../../catalog-wrappers.js";

export const routePath = "/services/film-cinema-and-entertainment";

export function renderPage(): string {
  return renderDivisionDocument("film-cinema-and-entertainment");
}
