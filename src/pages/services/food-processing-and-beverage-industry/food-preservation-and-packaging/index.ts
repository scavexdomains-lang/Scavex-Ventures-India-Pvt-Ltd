import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/food-processing-and-beverage-industry/food-preservation-and-packaging";

export function renderPage(): string {
  return renderSubcategoryDocument("food-processing-and-beverage-industry", "food-preservation-and-packaging");
}
