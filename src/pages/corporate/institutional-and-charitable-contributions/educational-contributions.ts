import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/institutional-and-charitable-contributions/educational-contributions";

export function renderPage(): string {
  return renderCorporateItemDocument("institutional-and-charitable-contributions", "educational-contributions");
}
