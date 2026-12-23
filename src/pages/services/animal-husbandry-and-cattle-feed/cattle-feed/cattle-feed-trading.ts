import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/animal-husbandry-and-cattle-feed/cattle-feed/cattle-feed-trading";

export function renderPage(): string {
  return renderServiceDocument("animal-husbandry-and-cattle-feed", "cattle-feed", "cattle-feed-trading");
}
