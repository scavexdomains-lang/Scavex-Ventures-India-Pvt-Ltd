import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "sports-yoga-and-wellness-management")!;
const sub = div.subcategories.find((s) => s.slug === "corporate-wellness")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function SportsYogaAndWellnessManagementCorporateWellnessPage() {
  return <PageShell html={html} />;
}
