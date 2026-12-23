import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/government-schemes-and-development-support/government-support-services/government-scheme-facilitation";

export function renderPage(): string {
  return renderServiceDocument("government-schemes-and-development-support", "government-support-services", "government-scheme-facilitation");
}
