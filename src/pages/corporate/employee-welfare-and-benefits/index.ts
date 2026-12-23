import { renderCorporateCategoryDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/employee-welfare-and-benefits";

export function renderPage(): string {
  return renderCorporateCategoryDocument("employee-welfare-and-benefits");
}
