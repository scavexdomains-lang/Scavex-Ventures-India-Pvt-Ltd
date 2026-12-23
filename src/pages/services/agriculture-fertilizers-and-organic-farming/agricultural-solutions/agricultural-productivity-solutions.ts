import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/agriculture-fertilizers-and-organic-farming/agricultural-solutions/agricultural-productivity-solutions";

export function renderPage(): string {
  return renderServiceDocument("agriculture-fertilizers-and-organic-farming", "agricultural-solutions", "agricultural-productivity-solutions");
}
