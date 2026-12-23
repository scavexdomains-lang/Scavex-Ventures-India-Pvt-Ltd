import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/finance-and-financial-advisory/financial-facilitation";

export function renderPage(): string {
  return renderSubcategoryDocument("finance-and-financial-advisory", "financial-facilitation");
}
