import { renderDivisionDocument } from "../../catalog-wrappers.js";

export const routePath = "/services/printing-publishing-and-materials";

export function renderPage(): string {
  return renderDivisionDocument("printing-publishing-and-materials");
}
