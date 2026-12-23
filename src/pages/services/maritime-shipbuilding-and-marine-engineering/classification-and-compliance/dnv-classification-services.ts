import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/maritime-shipbuilding-and-marine-engineering/classification-and-compliance/dnv-classification-services";

export function renderPage(): string {
  return renderServiceDocument("maritime-shipbuilding-and-marine-engineering", "classification-and-compliance", "dnv-classification-services");
}
