import { renderCorporateCategoryDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/corporate-borrowing-and-financial-guarantees";

export function renderPage(): string {
  return renderCorporateCategoryDocument("corporate-borrowing-and-financial-guarantees");
}
