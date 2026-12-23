import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/food-processing-and-beverage-industry/food-and-beverage-trade/import-and-export";

export function renderPage(): string {
  return renderServiceDocument("food-processing-and-beverage-industry", "food-and-beverage-trade", "import-and-export");
}
