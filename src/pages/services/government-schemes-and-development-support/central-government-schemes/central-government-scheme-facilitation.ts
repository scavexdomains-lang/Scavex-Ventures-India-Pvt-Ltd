import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/government-schemes-and-development-support/central-government-schemes/central-government-scheme-facilitation";

export function renderPage(): string {
  return renderServiceDocument("government-schemes-and-development-support", "central-government-schemes", "central-government-scheme-facilitation");
}
