import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/corporate-assets-and-property-management/property-mortgage";

export function renderPage(): string {
  return renderCorporateItemDocument("corporate-assets-and-property-management", "property-mortgage");
}
