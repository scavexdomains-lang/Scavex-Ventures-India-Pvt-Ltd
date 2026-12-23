import { renderDivisionDocument } from "../../catalog-wrappers.js";

export const routePath = "/services/animal-husbandry-and-cattle-feed";

export function renderPage(): string {
  return renderDivisionDocument("animal-husbandry-and-cattle-feed");
}
