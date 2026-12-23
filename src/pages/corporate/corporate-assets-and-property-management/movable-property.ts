import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/corporate-assets-and-property-management/movable-property";

export function renderPage(): string {
  return renderCorporateItemDocument("corporate-assets-and-property-management", "movable-property");
}
