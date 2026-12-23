import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/corporate-management-and-business-consultancy/institutional-consultancy";

export function renderPage(): string {
  return renderSubcategoryDocument("corporate-management-and-business-consultancy", "institutional-consultancy");
}
