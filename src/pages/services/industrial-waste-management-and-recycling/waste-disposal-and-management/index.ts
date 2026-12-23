import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/industrial-waste-management-and-recycling/waste-disposal-and-management";

export function renderPage(): string {
  return renderSubcategoryDocument("industrial-waste-management-and-recycling", "waste-disposal-and-management");
}
