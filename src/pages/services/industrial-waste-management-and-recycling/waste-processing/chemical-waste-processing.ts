import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/industrial-waste-management-and-recycling/waste-processing/chemical-waste-processing";

export function renderPage(): string {
  return renderServiceDocument("industrial-waste-management-and-recycling", "waste-processing", "chemical-waste-processing");
}
