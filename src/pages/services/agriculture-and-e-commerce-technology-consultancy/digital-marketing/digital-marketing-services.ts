import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/agriculture-and-e-commerce-technology-consultancy/digital-marketing/digital-marketing-services";

export function renderPage(): string {
  return renderServiceDocument("agriculture-and-e-commerce-technology-consultancy", "digital-marketing", "digital-marketing-services");
}
