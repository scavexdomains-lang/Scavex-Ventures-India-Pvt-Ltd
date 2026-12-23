import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/corporate-management-and-business-consultancy/management-consultancy/organisational-development";

export function renderPage(): string {
  return renderServiceDocument("corporate-management-and-business-consultancy", "management-consultancy", "organisational-development");
}
