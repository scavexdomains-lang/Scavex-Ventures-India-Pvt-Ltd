import { renderCorporateHubDocument } from "../catalog-wrappers.js";

export const routePath = "/corporate";

export function renderPage(): string {
  return renderCorporateHubDocument();
}
