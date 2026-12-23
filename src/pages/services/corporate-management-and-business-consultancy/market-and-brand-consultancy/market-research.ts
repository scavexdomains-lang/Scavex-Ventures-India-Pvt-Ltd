import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/corporate-management-and-business-consultancy/market-and-brand-consultancy/market-research";

export function renderPage(): string {
  return renderServiceDocument("corporate-management-and-business-consultancy", "market-and-brand-consultancy", "market-research");
}
