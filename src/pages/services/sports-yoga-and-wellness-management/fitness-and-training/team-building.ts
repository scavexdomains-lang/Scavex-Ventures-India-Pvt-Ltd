import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = "/services/sports-yoga-and-wellness-management/fitness-and-training/team-building";

export function renderPage(): string {
  return renderServiceDocument("sports-yoga-and-wellness-management", "fitness-and-training", "team-building");
}
