import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/cryptocurrency-and-blockchain-solutions/blockchain-development";

export function renderPage(): string {
  return renderSubcategoryDocument("cryptocurrency-and-blockchain-solutions", "blockchain-development");
}
