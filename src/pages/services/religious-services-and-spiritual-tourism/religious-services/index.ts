import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/religious-services-and-spiritual-tourism/religious-services";

export function renderPage(): string {
  return renderSubcategoryDocument("religious-services-and-spiritual-tourism", "religious-services");
}
