import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/sports-yoga-and-wellness-management/sports-management/sports-management-consultancy";

export function renderPage(): string {
  return renderServiceDocument("sports-yoga-and-wellness-management", "sports-management", "sports-management-consultancy");
}
