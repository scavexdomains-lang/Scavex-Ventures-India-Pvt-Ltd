import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/institutional-and-charitable-contributions/research-institution-support";

export function renderPage(): string {
  return renderCorporateItemDocument("institutional-and-charitable-contributions", "research-institution-support");
}
