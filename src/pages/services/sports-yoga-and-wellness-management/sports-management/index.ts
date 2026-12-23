import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/sports-yoga-and-wellness-management/sports-management";

export function renderPage(): string {
  return renderSubcategoryDocument("sports-yoga-and-wellness-management", "sports-management");
}
