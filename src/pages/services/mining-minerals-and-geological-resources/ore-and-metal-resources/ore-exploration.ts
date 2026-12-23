import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/mining-minerals-and-geological-resources/ore-and-metal-resources/ore-exploration";

export function renderPage(): string {
  return renderServiceDocument("mining-minerals-and-geological-resources", "ore-and-metal-resources", "ore-exploration");
}
