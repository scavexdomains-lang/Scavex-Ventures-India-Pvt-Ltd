import { renderCorporateCategoryDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/corporate-finance-and-banking";

export function renderPage(): string {
  return renderCorporateCategoryDocument("corporate-finance-and-banking");
}
