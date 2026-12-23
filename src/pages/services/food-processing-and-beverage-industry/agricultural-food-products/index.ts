import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/food-processing-and-beverage-industry/agricultural-food-products";

export function renderPage(): string {
  return renderSubcategoryDocument("food-processing-and-beverage-industry", "agricultural-food-products");
}
