import { renderDivisionDocument } from "../../catalog-wrappers.js";

export const routePath = "/services/political-consulting-and-public-affairs";

export function renderPage(): string {
  return renderDivisionDocument("political-consulting-and-public-affairs");
}
