import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/government-schemes-and-development-support/government-support-services/allied-support-services";

export function renderPage(): string {
  return renderServiceDocument("government-schemes-and-development-support", "government-support-services", "allied-support-services");
}
