import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/animal-husbandry-and-cattle-feed/cattle-feed/compound-cattle-feed";

export function renderPage(): string {
  return renderServiceDocument("animal-husbandry-and-cattle-feed", "cattle-feed", "compound-cattle-feed");
}
