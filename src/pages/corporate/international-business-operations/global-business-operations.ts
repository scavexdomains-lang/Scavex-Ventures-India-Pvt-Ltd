import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/international-business-operations/global-business-operations";

export function renderPage(): string {
  return renderCorporateItemDocument("international-business-operations", "global-business-operations");
}
