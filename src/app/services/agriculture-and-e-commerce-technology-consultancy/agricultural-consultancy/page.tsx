import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "agriculture-and-e-commerce-technology-consultancy")!;
const sub = div.subcategories.find((s) => s.slug === "agricultural-consultancy")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function AgricultureAndECommerceTechnologyConsultancyAgriculturalConsultancyPage() {
  return <PageShell html={html} />;
}
