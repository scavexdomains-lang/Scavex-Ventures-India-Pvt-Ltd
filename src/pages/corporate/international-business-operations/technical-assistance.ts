import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/international-business-operations/technical-assistance";

export function renderPage(): string {
  return renderCorporateItemDocument("international-business-operations", "technical-assistance");
}
