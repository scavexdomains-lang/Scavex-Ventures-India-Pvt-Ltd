import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/corporate-agency-and-distribution-network/business-representation";

export function renderPage(): string {
  return renderCorporateItemDocument("corporate-agency-and-distribution-network", "business-representation");
}
