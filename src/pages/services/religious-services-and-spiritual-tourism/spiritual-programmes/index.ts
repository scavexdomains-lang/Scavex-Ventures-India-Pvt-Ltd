import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/religious-services-and-spiritual-tourism/spiritual-programmes";

export function renderPage(): string {
  return renderSubcategoryDocument("religious-services-and-spiritual-tourism", "spiritual-programmes");
}
