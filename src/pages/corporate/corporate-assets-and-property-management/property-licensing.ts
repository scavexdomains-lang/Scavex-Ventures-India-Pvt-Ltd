import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/corporate-assets-and-property-management/property-licensing";

export function renderPage(): string {
  return renderCorporateItemDocument("corporate-assets-and-property-management", "property-licensing");
}
