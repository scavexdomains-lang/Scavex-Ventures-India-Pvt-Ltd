import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "sports-yoga-and-wellness-management")!;
const sub = div.subcategories.find((s) => s.slug === "sports-management")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function SportsYogaAndWellnessManagementSportsManagementPage() {
  return <PageShell html={html} />;
}
