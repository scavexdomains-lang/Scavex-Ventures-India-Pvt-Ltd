import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/corporate-management-and-business-consultancy/management-consultancy/human-resource-management";

export function renderPage(): string {
  return renderServiceDocument("corporate-management-and-business-consultancy", "management-consultancy", "human-resource-management");
}
