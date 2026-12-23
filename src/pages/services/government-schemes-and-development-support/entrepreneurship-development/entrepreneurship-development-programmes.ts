import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/government-schemes-and-development-support/entrepreneurship-development/entrepreneurship-development-programmes";

export function renderPage(): string {
  return renderServiceDocument("government-schemes-and-development-support", "entrepreneurship-development", "entrepreneurship-development-programmes");
}
