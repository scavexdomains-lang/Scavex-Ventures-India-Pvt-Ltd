import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/business-acquisition-and-corporate-expansion/trademark-acquisition";

export function renderPage(): string {
  return renderCorporateItemDocument("business-acquisition-and-corporate-expansion", "trademark-acquisition");
}
