import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/printing-publishing-and-materials/printing-materials/allied-printing-products";

export function renderPage(): string {
  return renderServiceDocument("printing-publishing-and-materials", "printing-materials", "allied-printing-products");
}
