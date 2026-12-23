import { renderDivisionDocument } from "../../catalog-wrappers.js";

export const routePath = "/services/food-processing-and-beverage-industry";

export function renderPage(): string {
  return renderDivisionDocument("food-processing-and-beverage-industry");
}
