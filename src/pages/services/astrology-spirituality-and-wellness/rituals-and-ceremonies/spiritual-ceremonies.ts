import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/astrology-spirituality-and-wellness/rituals-and-ceremonies/spiritual-ceremonies";

export function renderPage(): string {
  return renderServiceDocument("astrology-spirituality-and-wellness", "rituals-and-ceremonies", "spiritual-ceremonies");
}
