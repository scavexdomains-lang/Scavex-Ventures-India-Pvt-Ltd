import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/corporate-borrowing-and-financial-guarantees/credit-facilities";

export function renderPage(): string {
  return renderCorporateItemDocument("corporate-borrowing-and-financial-guarantees", "credit-facilities");
}
