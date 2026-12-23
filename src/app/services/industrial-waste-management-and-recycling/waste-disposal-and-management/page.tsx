import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "industrial-waste-management-and-recycling")!;
const sub = div.subcategories.find((s) => s.slug === "waste-disposal-and-management")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function IndustrialWasteManagementAndRecyclingWasteDisposalAndManagementPage() {
  return <PageShell html={html} />;
}
