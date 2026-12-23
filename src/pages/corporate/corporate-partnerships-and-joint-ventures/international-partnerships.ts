import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/corporate-partnerships-and-joint-ventures/international-partnerships";

export function renderPage(): string {
  return renderCorporateItemDocument("corporate-partnerships-and-joint-ventures", "international-partnerships");
}
