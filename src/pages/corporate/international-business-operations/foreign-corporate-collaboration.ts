import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/international-business-operations/foreign-corporate-collaboration";

export function renderPage(): string {
  return renderCorporateItemDocument("international-business-operations", "foreign-corporate-collaboration");
}
