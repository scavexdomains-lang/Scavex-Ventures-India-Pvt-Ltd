import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/corporate-management-and-business-consultancy/business-consultancy/corporate-consultancy";

export function renderPage(): string {
  return renderServiceDocument("corporate-management-and-business-consultancy", "business-consultancy", "corporate-consultancy");
}
