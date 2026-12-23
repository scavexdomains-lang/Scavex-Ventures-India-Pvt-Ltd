import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/corporate-borrowing-and-financial-guarantees/corporate-borrowing";

export function renderPage(): string {
  return renderCorporateItemDocument("corporate-borrowing-and-financial-guarantees", "corporate-borrowing");
}
