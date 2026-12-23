import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/government-schemes-and-development-support/state-government-schemes";

export function renderPage(): string {
  return renderSubcategoryDocument("government-schemes-and-development-support", "state-government-schemes");
}
