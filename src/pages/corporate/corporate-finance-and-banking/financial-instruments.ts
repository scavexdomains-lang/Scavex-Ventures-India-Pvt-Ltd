import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/corporate-finance-and-banking/financial-instruments";

export function renderPage(): string {
  return renderCorporateItemDocument("corporate-finance-and-banking", "financial-instruments");
}
