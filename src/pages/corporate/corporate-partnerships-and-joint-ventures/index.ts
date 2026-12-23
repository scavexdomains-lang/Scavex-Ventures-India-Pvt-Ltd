import { renderCorporateCategoryDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/corporate-partnerships-and-joint-ventures";

export function renderPage(): string {
  return renderCorporateCategoryDocument("corporate-partnerships-and-joint-ventures");
}
