import { renderCorporateCategoryDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/international-business-operations";

export function renderPage(): string {
  return renderCorporateCategoryDocument("international-business-operations");
}
