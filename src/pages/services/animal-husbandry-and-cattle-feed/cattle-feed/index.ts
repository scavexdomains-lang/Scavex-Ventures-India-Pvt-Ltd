import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/animal-husbandry-and-cattle-feed/cattle-feed";

export function renderPage(): string {
  return renderSubcategoryDocument("animal-husbandry-and-cattle-feed", "cattle-feed");
}
