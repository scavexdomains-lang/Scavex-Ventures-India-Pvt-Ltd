import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/astrology-spirituality-and-wellness/astrology/vedic-astrology";

export function renderPage(): string {
  return renderServiceDocument("astrology-spirituality-and-wellness", "astrology", "vedic-astrology");
}
