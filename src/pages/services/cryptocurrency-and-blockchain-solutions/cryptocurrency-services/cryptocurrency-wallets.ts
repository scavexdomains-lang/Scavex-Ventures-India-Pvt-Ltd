import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/cryptocurrency-and-blockchain-solutions/cryptocurrency-services/cryptocurrency-wallets";

export function renderPage(): string {
  return renderServiceDocument("cryptocurrency-and-blockchain-solutions", "cryptocurrency-services", "cryptocurrency-wallets");
}
