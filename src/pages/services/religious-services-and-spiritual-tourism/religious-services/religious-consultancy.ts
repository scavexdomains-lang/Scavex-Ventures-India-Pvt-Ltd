import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/religious-services-and-spiritual-tourism/religious-services/religious-consultancy";

export function renderPage(): string {
  return renderServiceDocument("religious-services-and-spiritual-tourism", "religious-services", "religious-consultancy");
}
