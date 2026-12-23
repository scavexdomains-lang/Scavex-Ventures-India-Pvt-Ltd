import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/employee-welfare-and-benefits/gratuity-funds";

export function renderPage(): string {
  return renderCorporateItemDocument("employee-welfare-and-benefits", "gratuity-funds");
}
