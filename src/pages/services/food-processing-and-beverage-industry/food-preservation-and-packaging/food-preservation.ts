import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/food-processing-and-beverage-industry/food-preservation-and-packaging/food-preservation";

export function renderPage(): string {
  return renderServiceDocument("food-processing-and-beverage-industry", "food-preservation-and-packaging", "food-preservation");
}
