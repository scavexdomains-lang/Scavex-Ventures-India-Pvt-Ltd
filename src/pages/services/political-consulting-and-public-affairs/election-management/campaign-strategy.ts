import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/political-consulting-and-public-affairs/election-management/campaign-strategy";

export function renderPage(): string {
  return renderServiceDocument("political-consulting-and-public-affairs", "election-management", "campaign-strategy");
}
