import { renderCorporateCategoryDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/global-branches-and-establishments";

export function renderPage(): string {
  return renderCorporateCategoryDocument("global-branches-and-establishments");
}
