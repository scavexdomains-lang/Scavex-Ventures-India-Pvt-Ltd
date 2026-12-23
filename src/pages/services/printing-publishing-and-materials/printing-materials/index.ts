import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/printing-publishing-and-materials/printing-materials";

export function renderPage(): string {
  return renderSubcategoryDocument("printing-publishing-and-materials", "printing-materials");
}
