import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/corporate-lobbying-and-government-relations/policy-and-advocacy/corporate-advocacy";

export function renderPage(): string {
  return renderServiceDocument("corporate-lobbying-and-government-relations", "policy-and-advocacy", "corporate-advocacy");
}
