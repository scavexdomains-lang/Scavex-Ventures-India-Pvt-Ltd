import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/astrology-spirituality-and-wellness/spiritual-guidance/divination-and-prashanam";

export function renderPage(): string {
  return renderServiceDocument("astrology-spirituality-and-wellness", "spiritual-guidance", "divination-and-prashanam");
}
