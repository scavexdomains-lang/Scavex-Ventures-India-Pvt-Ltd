import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/intellectual-property-and-technology-rights/manufacturing-know-how";

export function renderPage(): string {
  return renderCorporateItemDocument("intellectual-property-and-technology-rights", "manufacturing-know-how");
}
