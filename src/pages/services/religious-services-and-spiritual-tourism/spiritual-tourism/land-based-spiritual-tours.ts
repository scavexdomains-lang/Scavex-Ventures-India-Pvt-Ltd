import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/religious-services-and-spiritual-tourism/spiritual-tourism/land-based-spiritual-tours";

export function renderPage(): string {
  return renderServiceDocument("religious-services-and-spiritual-tourism", "spiritual-tourism", "land-based-spiritual-tours");
}
