import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/government-schemes-and-development-support/state-government-schemes/state-government-scheme-facilitation";

export function renderPage(): string {
  return renderServiceDocument("government-schemes-and-development-support", "state-government-schemes", "state-government-scheme-facilitation");
}
