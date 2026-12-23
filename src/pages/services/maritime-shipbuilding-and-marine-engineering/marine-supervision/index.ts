import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/maritime-shipbuilding-and-marine-engineering/marine-supervision";

export function renderPage(): string {
  return renderSubcategoryDocument("maritime-shipbuilding-and-marine-engineering", "marine-supervision");
}
