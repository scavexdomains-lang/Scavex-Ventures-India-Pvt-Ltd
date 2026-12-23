import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "agriculture-fertilizers-and-organic-farming")!;
const sub = div.subcategories.find((s) => s.slug === "agricultural-equipment")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function AgricultureFertilizersAndOrganicFarmingAgriculturalEquipmentPage() {
  return <PageShell html={html} />;
}
