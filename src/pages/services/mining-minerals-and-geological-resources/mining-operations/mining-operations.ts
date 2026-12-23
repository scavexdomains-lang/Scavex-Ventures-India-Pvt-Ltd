import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/mining-minerals-and-geological-resources/mining-operations/mining-operations";

export function renderPage(): string {
  return renderServiceDocument("mining-minerals-and-geological-resources", "mining-operations", "mining-operations");
}
