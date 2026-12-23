import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/corporate-lobbying-and-government-relations/policy-and-advocacy";

export function renderPage(): string {
  return renderSubcategoryDocument("corporate-lobbying-and-government-relations", "policy-and-advocacy");
}
