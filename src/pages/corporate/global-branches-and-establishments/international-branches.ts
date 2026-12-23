import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/global-branches-and-establishments/international-branches";

export function renderPage(): string {
  return renderCorporateItemDocument("global-branches-and-establishments", "international-branches");
}
