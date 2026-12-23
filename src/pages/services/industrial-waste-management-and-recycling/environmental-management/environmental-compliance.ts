import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/industrial-waste-management-and-recycling/environmental-management/environmental-compliance";

export function renderPage(): string {
  return renderServiceDocument("industrial-waste-management-and-recycling", "environmental-management", "environmental-compliance");
}
