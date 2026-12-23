import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/international-business-operations/overseas-business-establishment";

export function renderPage(): string {
  return renderCorporateItemDocument("international-business-operations", "overseas-business-establishment");
}
