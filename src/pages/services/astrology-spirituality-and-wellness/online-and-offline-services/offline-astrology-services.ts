import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/astrology-spirituality-and-wellness/online-and-offline-services/offline-astrology-services";

export function renderPage(): string {
  return renderServiceDocument("astrology-spirituality-and-wellness", "online-and-offline-services", "offline-astrology-services");
}
