import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/film-cinema-and-entertainment/cinema-infrastructure/multiplex-management";

export function renderPage(): string {
  return renderServiceDocument("film-cinema-and-entertainment", "cinema-infrastructure", "multiplex-management");
}
