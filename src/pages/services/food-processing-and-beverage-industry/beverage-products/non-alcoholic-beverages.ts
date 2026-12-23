import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/food-processing-and-beverage-industry/beverage-products/non-alcoholic-beverages";

export function renderPage(): string {
  return renderServiceDocument("food-processing-and-beverage-industry", "beverage-products", "non-alcoholic-beverages");
}
