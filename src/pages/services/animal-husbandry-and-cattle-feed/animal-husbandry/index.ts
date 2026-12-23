import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/animal-husbandry-and-cattle-feed/animal-husbandry";

export function renderPage(): string {
  return renderSubcategoryDocument("animal-husbandry-and-cattle-feed", "animal-husbandry");
}
