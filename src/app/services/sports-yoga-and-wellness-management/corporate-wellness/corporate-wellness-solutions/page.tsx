import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "sports-yoga-and-wellness-management")!;
const sub = div.subcategories.find((s) => s.slug === "corporate-wellness")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "corporate-wellness-solutions");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function CorporateWellnessCorporateWellnessSolutionsPage() {
  return <PageShell html={html} />;
}
