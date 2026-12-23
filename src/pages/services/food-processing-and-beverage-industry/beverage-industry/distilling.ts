import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/food-processing-and-beverage-industry/beverage-industry/distilling";

export function renderPage(): string {
  return renderServiceDocument("food-processing-and-beverage-industry", "beverage-industry", "distilling");
}
