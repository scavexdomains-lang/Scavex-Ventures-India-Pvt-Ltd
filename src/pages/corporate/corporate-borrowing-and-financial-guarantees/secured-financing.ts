import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/corporate-borrowing-and-financial-guarantees/secured-financing";

export function renderPage(): string {
  return renderCorporateItemDocument("corporate-borrowing-and-financial-guarantees", "secured-financing");
}
