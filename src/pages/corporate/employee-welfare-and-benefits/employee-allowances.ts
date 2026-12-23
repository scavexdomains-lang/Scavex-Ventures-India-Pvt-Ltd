import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/employee-welfare-and-benefits/employee-allowances";

export function renderPage(): string {
  return renderCorporateItemDocument("employee-welfare-and-benefits", "employee-allowances");
}
