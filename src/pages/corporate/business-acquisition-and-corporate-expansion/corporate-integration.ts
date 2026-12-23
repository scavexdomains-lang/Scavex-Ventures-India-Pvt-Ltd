import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/business-acquisition-and-corporate-expansion/corporate-integration";

export function renderPage(): string {
  return renderCorporateItemDocument("business-acquisition-and-corporate-expansion", "corporate-integration");
}
