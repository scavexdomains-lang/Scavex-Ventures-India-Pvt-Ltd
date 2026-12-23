import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/political-consulting-and-public-affairs/public-relations-and-communication/speech-writing";

export function renderPage(): string {
  return renderServiceDocument("political-consulting-and-public-affairs", "public-relations-and-communication", "speech-writing");
}
