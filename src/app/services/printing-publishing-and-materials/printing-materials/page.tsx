import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "printing-publishing-and-materials")!;
const sub = div.subcategories.find((s) => s.slug === "printing-materials")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function PrintingPublishingAndMaterialsPrintingMaterialsPage() {
  return <PageShell html={html} />;
}
