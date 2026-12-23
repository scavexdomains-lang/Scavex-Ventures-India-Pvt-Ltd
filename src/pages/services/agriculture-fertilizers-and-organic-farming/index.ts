import { renderDivisionDocument } from "../../catalog-wrappers.js";

export const routePath = "/services/agriculture-fertilizers-and-organic-farming";

export function renderPage(): string {
  return renderDivisionDocument("agriculture-fertilizers-and-organic-farming");
}
