import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/food-processing-and-beverage-industry/food-manufacturing/semi-processed-food-products";

export function renderPage(): string {
  return renderServiceDocument("food-processing-and-beverage-industry", "food-manufacturing", "semi-processed-food-products");
}
