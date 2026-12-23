import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/finance-and-financial-advisory/financial-consultancy/business-financial-consulting";

export function renderPage(): string {
  return renderServiceDocument("finance-and-financial-advisory", "financial-consultancy", "business-financial-consulting");
}
