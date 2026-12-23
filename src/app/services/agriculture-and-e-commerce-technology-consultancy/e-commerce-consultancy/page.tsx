import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "agriculture-and-e-commerce-technology-consultancy")!;
const sub = div.subcategories.find((s) => s.slug === "e-commerce-consultancy")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function AgricultureAndECommerceTechnologyConsultancyECommerceConsultancyPage() {
  return <PageShell html={html} />;
}
