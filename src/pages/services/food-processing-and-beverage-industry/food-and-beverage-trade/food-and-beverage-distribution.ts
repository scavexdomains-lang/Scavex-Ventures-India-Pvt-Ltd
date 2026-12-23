import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/food-processing-and-beverage-industry/food-and-beverage-trade/food-and-beverage-distribution";

export function renderPage(): string {
  return renderServiceDocument("food-processing-and-beverage-industry", "food-and-beverage-trade", "food-and-beverage-distribution");
}
