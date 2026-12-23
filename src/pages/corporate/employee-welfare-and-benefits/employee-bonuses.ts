import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/employee-welfare-and-benefits/employee-bonuses";

export function renderPage(): string {
  return renderCorporateItemDocument("employee-welfare-and-benefits", "employee-bonuses");
}
