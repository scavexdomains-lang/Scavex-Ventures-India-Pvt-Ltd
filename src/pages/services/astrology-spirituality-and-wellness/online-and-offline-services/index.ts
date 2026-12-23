import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/astrology-spirituality-and-wellness/online-and-offline-services";

export function renderPage(): string {
  return renderSubcategoryDocument("astrology-spirituality-and-wellness", "online-and-offline-services");
}
