import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/corporate-agency-and-distribution-network/dealer-network";

export function renderPage(): string {
  return renderCorporateItemDocument("corporate-agency-and-distribution-network", "dealer-network");
}
