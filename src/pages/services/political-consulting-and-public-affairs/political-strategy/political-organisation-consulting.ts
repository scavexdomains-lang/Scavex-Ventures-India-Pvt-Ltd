import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/political-consulting-and-public-affairs/political-strategy/political-organisation-consulting";

export function renderPage(): string {
  return renderServiceDocument("political-consulting-and-public-affairs", "political-strategy", "political-organisation-consulting");
}
