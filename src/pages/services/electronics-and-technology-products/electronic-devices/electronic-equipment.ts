import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/electronics-and-technology-products/electronic-devices/electronic-equipment";

export function renderPage(): string {
  return renderServiceDocument("electronics-and-technology-products", "electronic-devices", "electronic-equipment");
}
