import { renderCorporateCategoryDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/business-acquisition-and-corporate-expansion";

export function renderPage(): string {
  return renderCorporateCategoryDocument("business-acquisition-and-corporate-expansion");
}
