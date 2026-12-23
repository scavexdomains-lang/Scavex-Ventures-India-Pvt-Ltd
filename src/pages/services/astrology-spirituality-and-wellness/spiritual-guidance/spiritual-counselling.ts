import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/astrology-spirituality-and-wellness/spiritual-guidance/spiritual-counselling";

export function renderPage(): string {
  return renderServiceDocument("astrology-spirituality-and-wellness", "spiritual-guidance", "spiritual-counselling");
}
