import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/finance-and-financial-advisory/financial-advisory/financial-business-advisory";

export function renderPage(): string {
  return renderServiceDocument("finance-and-financial-advisory", "financial-advisory", "financial-business-advisory");
}
