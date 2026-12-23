import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/government-schemes-and-development-support/central-government-schemes";

export function renderPage(): string {
  return renderSubcategoryDocument("government-schemes-and-development-support", "central-government-schemes");
}
