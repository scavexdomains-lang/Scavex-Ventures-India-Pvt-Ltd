import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/industrial-waste-management-and-recycling/waste-collection/electronic-waste-collection";

export function renderPage(): string {
  return renderServiceDocument("industrial-waste-management-and-recycling", "waste-collection", "electronic-waste-collection");
}
