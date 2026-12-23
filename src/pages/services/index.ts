import { renderServicesHubDocument } from "../catalog-wrappers.js";

export const routePath = "/services";

export function renderPage(): string {
  return renderServicesHubDocument();
}
