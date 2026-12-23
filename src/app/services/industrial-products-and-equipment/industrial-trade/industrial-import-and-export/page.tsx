import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "industrial-products-and-equipment")!;
const sub = div.subcategories.find((s) => s.slug === "industrial-trade")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "industrial-import-and-export");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function IndustrialTradeIndustrialImportAndExportPage() {
  return <PageShell html={html} />;
}
