import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/astrology-spirituality-and-wellness/rituals-and-ceremonies/religious-rituals";

export function renderPage(): string {
  return renderServiceDocument("astrology-spirituality-and-wellness", "rituals-and-ceremonies", "religious-rituals");
}
