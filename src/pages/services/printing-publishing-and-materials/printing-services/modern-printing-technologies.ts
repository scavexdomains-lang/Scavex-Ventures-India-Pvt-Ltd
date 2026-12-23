import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/printing-publishing-and-materials/printing-services/modern-printing-technologies";

export function renderPage(): string {
  return renderServiceDocument("printing-publishing-and-materials", "printing-services", "modern-printing-technologies");
}
