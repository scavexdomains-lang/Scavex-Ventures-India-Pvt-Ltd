import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/corporate-partnerships-and-joint-ventures/profit-sharing-partnerships";

export function renderPage(): string {
  return renderCorporateItemDocument("corporate-partnerships-and-joint-ventures", "profit-sharing-partnerships");
}
