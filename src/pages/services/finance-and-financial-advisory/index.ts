import { renderDivisionDocument } from "../../catalog-wrappers.js";

export const routePath = "/services/finance-and-financial-advisory";

export function renderPage(): string {
  return renderDivisionDocument("finance-and-financial-advisory");
}
