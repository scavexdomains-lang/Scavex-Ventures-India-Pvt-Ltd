import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/corporate-lobbying-and-government-relations/government-relations/political-relations";

export function renderPage(): string {
  return renderServiceDocument("corporate-lobbying-and-government-relations", "government-relations", "political-relations");
}
