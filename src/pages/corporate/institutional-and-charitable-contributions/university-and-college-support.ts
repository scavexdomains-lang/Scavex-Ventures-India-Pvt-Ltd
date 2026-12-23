import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = "/corporate/institutional-and-charitable-contributions/university-and-college-support";

export function renderPage(): string {
  return renderCorporateItemDocument("institutional-and-charitable-contributions", "university-and-college-support");
}
