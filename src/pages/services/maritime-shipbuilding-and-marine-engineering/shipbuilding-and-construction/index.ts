import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/maritime-shipbuilding-and-marine-engineering/shipbuilding-and-construction";

export function renderPage(): string {
  return renderSubcategoryDocument("maritime-shipbuilding-and-marine-engineering", "shipbuilding-and-construction");
}
