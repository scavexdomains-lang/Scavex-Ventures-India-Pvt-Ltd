import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "real-estate-construction-and-infrastructure")!;
const sub = div.subcategories.find((s) => s.slug === "real-estate")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function RealEstateConstructionAndInfrastructureRealEstatePage() {
  return <PageShell html={html} />;
}
