import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/professional-scientific-and-technical-services/scientific-services/research-and-development";

export function renderPage(): string {
  return renderServiceDocument("professional-scientific-and-technical-services", "scientific-services", "research-and-development");
}
