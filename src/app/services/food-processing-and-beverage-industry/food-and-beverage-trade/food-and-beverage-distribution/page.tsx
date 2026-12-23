import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "food-processing-and-beverage-industry")!;
const sub = div.subcategories.find((s) => s.slug === "food-and-beverage-trade")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "food-and-beverage-distribution");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function FoodAndBeverageTradeFoodAndBeverageDistributionPage() {
  return <PageShell html={html} />;
}
