import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/mining-minerals-and-geological-resources/ore-and-metal-resources/geological-resources";

export function renderPage(): string {
  return renderServiceDocument("mining-minerals-and-geological-resources", "ore-and-metal-resources", "geological-resources");
}
