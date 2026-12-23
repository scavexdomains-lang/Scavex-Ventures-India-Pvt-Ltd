import { renderCorporateCategoryDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/intellectual-property-and-technology-rights";

export function renderPage(): string {
  return renderCorporateCategoryDocument("intellectual-property-and-technology-rights");
}
