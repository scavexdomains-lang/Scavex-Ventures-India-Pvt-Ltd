import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/professional-scientific-and-technical-services/professional-consultancy/professional-consulting";

export function renderPage(): string {
  return renderServiceDocument("professional-scientific-and-technical-services", "professional-consultancy", "professional-consulting");
}
