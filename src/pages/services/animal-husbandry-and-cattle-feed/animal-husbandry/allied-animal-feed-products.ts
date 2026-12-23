import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/animal-husbandry-and-cattle-feed/animal-husbandry/allied-animal-feed-products";

export function renderPage(): string {
  return renderServiceDocument("animal-husbandry-and-cattle-feed", "animal-husbandry", "allied-animal-feed-products");
}
