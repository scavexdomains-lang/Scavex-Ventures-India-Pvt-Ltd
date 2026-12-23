import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/animal-husbandry-and-cattle-feed/animal-husbandry/animal-feed-distribution";

export function renderPage(): string {
  return renderServiceDocument("animal-husbandry-and-cattle-feed", "animal-husbandry", "animal-feed-distribution");
}
