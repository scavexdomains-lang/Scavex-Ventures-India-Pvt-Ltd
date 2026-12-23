import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/maritime-shipbuilding-and-marine-engineering/marine-supervision/owner-representative-services";

export function renderPage(): string {
  return renderServiceDocument("maritime-shipbuilding-and-marine-engineering", "marine-supervision", "owner-representative-services");
}
