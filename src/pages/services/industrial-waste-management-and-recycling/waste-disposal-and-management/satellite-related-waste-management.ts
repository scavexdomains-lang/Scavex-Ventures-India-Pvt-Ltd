import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/industrial-waste-management-and-recycling/waste-disposal-and-management/satellite-related-waste-management";

export function renderPage(): string {
  return renderServiceDocument("industrial-waste-management-and-recycling", "waste-disposal-and-management", "satellite-related-waste-management");
}
