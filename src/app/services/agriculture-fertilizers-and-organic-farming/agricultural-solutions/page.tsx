import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "agriculture-fertilizers-and-organic-farming")!;
const sub = div.subcategories.find((s) => s.slug === "agricultural-solutions")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function AgricultureFertilizersAndOrganicFarmingAgriculturalSolutionsPage() {
  return <PageShell html={html} />;
}
