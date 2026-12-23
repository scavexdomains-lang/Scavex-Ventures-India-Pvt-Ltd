import { renderCorporateCategoryDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/corporate-assets-and-property-management";

export function renderPage(): string {
  return renderCorporateCategoryDocument("corporate-assets-and-property-management");
}
