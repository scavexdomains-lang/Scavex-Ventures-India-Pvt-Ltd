import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/employee-welfare-and-benefits/superannuation-funds";

export function renderPage(): string {
  return renderCorporateItemDocument("employee-welfare-and-benefits", "superannuation-funds");
}
