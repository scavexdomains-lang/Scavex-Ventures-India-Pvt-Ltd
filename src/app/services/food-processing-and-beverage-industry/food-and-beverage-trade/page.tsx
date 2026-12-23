import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "food-processing-and-beverage-industry")!;
const sub = div.subcategories.find((s) => s.slug === "food-and-beverage-trade")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function FoodProcessingAndBeverageIndustryFoodAndBeverageTradePage() {
  return <PageShell html={html} />;
}
