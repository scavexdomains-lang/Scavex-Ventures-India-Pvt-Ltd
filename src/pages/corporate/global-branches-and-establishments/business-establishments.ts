import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/global-branches-and-establishments/business-establishments";

export function renderPage(): string {
  return renderCorporateItemDocument("global-branches-and-establishments", "business-establishments");
}
