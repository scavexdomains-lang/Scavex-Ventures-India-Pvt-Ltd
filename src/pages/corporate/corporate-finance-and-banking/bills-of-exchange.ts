import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/corporate-finance-and-banking/bills-of-exchange";

export function renderPage(): string {
  return renderCorporateItemDocument("corporate-finance-and-banking", "bills-of-exchange");
}
