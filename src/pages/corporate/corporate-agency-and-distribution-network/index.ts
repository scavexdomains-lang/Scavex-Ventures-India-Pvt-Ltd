import { renderCorporateCategoryDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/corporate-agency-and-distribution-network";

export function renderPage(): string {
  return renderCorporateCategoryDocument("corporate-agency-and-distribution-network");
}
