import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/political-consulting-and-public-affairs/public-relations-and-communication/political-public-relations";

export function renderPage(): string {
  return renderServiceDocument("political-consulting-and-public-affairs", "public-relations-and-communication", "political-public-relations");
}
