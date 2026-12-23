import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/corporate-lobbying-and-government-relations/government-relations";

export function renderPage(): string {
  return renderSubcategoryDocument("corporate-lobbying-and-government-relations", "government-relations");
}
