import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/corporate-partnerships-and-joint-ventures/corporate-collaborations";

export function renderPage(): string {
  return renderCorporateItemDocument("corporate-partnerships-and-joint-ventures", "corporate-collaborations");
}
