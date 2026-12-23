import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/maritime-shipbuilding-and-marine-engineering/maritime-consultancy";

export function renderPage(): string {
  return renderSubcategoryDocument("maritime-shipbuilding-and-marine-engineering", "maritime-consultancy");
}
