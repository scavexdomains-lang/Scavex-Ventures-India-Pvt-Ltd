import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/religious-services-and-spiritual-tourism/spiritual-guidance/astrological-guidance";

export function renderPage(): string {
  return renderServiceDocument("religious-services-and-spiritual-tourism", "spiritual-guidance", "astrological-guidance");
}
