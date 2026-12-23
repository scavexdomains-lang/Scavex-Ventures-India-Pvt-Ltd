import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/religious-services-and-spiritual-tourism/spiritual-guidance/horoscope-guidance";

export function renderPage(): string {
  return renderServiceDocument("religious-services-and-spiritual-tourism", "spiritual-guidance", "horoscope-guidance");
}
