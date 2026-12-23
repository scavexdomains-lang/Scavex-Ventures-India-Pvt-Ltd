import { renderCorporateCategoryDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/institutional-and-charitable-contributions";

export function renderPage(): string {
  return renderCorporateCategoryDocument("institutional-and-charitable-contributions");
}
