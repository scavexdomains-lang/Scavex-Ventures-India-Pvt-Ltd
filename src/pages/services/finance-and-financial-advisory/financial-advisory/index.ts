import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/finance-and-financial-advisory/financial-advisory";

export function renderPage(): string {
  return renderSubcategoryDocument("finance-and-financial-advisory", "financial-advisory");
}
