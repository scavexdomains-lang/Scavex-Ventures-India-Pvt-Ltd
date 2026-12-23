import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/mining-minerals-and-geological-resources/mineral-exploration/mineral-exploration";

export function renderPage(): string {
  return renderServiceDocument("mining-minerals-and-geological-resources", "mineral-exploration", "mineral-exploration");
}
