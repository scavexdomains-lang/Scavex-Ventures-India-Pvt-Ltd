import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/sports-yoga-and-wellness-management/corporate-wellness/corporate-wellness-solutions";

export function renderPage(): string {
  return renderServiceDocument("sports-yoga-and-wellness-management", "corporate-wellness", "corporate-wellness-solutions");
}
