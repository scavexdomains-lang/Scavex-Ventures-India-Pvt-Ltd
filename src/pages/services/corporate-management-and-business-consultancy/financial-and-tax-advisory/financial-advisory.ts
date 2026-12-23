import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/corporate-management-and-business-consultancy/financial-and-tax-advisory/financial-advisory";

export function renderPage(): string {
  return renderServiceDocument("corporate-management-and-business-consultancy", "financial-and-tax-advisory", "financial-advisory");
}
