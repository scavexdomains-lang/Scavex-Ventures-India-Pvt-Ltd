import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/professional-scientific-and-technical-services/professional-consultancy/industrial-consultancy";

export function renderPage(): string {
  return renderServiceDocument("professional-scientific-and-technical-services", "professional-consultancy", "industrial-consultancy");
}
