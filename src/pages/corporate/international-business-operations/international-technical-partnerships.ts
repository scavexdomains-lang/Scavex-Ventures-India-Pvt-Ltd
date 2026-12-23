import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/international-business-operations/international-technical-partnerships";

export function renderPage(): string {
  return renderCorporateItemDocument("international-business-operations", "international-technical-partnerships");
}
