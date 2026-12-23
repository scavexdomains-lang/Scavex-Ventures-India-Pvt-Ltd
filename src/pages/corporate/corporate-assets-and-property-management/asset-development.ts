import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/corporate-assets-and-property-management/asset-development";

export function renderPage(): string {
  return renderCorporateItemDocument("corporate-assets-and-property-management", "asset-development");
}
