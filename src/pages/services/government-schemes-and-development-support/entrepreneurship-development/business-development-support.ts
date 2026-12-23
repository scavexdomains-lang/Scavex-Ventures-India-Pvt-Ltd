import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/government-schemes-and-development-support/entrepreneurship-development/business-development-support";

export function renderPage(): string {
  return renderServiceDocument("government-schemes-and-development-support", "entrepreneurship-development", "business-development-support");
}
