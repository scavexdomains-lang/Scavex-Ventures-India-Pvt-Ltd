import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/government-schemes-and-development-support/entrepreneurship-development";

export function renderPage(): string {
  return renderSubcategoryDocument("government-schemes-and-development-support", "entrepreneurship-development");
}
