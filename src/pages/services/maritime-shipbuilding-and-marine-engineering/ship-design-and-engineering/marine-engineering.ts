import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/maritime-shipbuilding-and-marine-engineering/ship-design-and-engineering/marine-engineering";

export function renderPage(): string {
  return renderServiceDocument("maritime-shipbuilding-and-marine-engineering", "ship-design-and-engineering", "marine-engineering");
}
