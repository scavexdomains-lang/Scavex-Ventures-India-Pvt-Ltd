import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/corporate-lobbying-and-government-relations/government-relations/business-government-relations";

export function renderPage(): string {
  return renderServiceDocument("corporate-lobbying-and-government-relations", "government-relations", "business-government-relations");
}
