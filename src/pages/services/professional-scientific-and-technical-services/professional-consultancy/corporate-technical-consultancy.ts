import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/professional-scientific-and-technical-services/professional-consultancy/corporate-technical-consultancy";

export function renderPage(): string {
  return renderServiceDocument("professional-scientific-and-technical-services", "professional-consultancy", "corporate-technical-consultancy");
}
