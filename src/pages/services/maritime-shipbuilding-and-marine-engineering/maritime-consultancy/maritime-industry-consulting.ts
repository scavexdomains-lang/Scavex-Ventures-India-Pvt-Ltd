import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/maritime-shipbuilding-and-marine-engineering/maritime-consultancy/maritime-industry-consulting";

export function renderPage(): string {
  return renderServiceDocument("maritime-shipbuilding-and-marine-engineering", "maritime-consultancy", "maritime-industry-consulting");
}
