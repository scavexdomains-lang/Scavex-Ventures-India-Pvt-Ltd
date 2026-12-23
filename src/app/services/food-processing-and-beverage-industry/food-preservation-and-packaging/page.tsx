import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "food-processing-and-beverage-industry")!;
const sub = div.subcategories.find((s) => s.slug === "food-preservation-and-packaging")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function FoodProcessingAndBeverageIndustryFoodPreservationAndPackagingPage() {
  return <PageShell html={html} />;
}
