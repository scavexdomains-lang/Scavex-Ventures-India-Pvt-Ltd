import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/industrial-waste-management-and-recycling/waste-disposal-and-management/industrial-waste-disposal";

export function renderPage(): string {
  return renderServiceDocument("industrial-waste-management-and-recycling", "waste-disposal-and-management", "industrial-waste-disposal");
}
