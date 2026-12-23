import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/religious-services-and-spiritual-tourism/spiritual-guidance";

export function renderPage(): string {
  return renderSubcategoryDocument("religious-services-and-spiritual-tourism", "spiritual-guidance");
}
