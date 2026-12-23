import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/sports-yoga-and-wellness-management/fitness-and-training";

export function renderPage(): string {
  return renderSubcategoryDocument("sports-yoga-and-wellness-management", "fitness-and-training");
}
