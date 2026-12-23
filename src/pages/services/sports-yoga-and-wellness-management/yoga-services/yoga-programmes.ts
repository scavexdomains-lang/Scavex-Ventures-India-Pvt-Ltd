import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/sports-yoga-and-wellness-management/yoga-services/yoga-programmes";

export function renderPage(): string {
  return renderServiceDocument("sports-yoga-and-wellness-management", "yoga-services", "yoga-programmes");
}
