import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/international-business-operations/international-business-agreements";

export function renderPage(): string {
  return renderCorporateItemDocument("international-business-operations", "international-business-agreements");
}
