import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/industrial-waste-management-and-recycling/environmental-management/sustainable-waste-management";

export function renderPage(): string {
  return renderServiceDocument("industrial-waste-management-and-recycling", "environmental-management", "sustainable-waste-management");
}
