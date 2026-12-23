import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/agriculture-fertilizers-and-organic-farming/agricultural-inputs/agricultural-catalysts";

export function renderPage(): string {
  return renderServiceDocument("agriculture-fertilizers-and-organic-farming", "agricultural-inputs", "agricultural-catalysts");
}
