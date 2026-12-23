import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "electronics-and-technology-products")!;
const sub = div.subcategories.find((s) => s.slug === "electronics-trade")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "electronics-import-and-export");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function ElectronicsTradeElectronicsImportAndExportPage() {
  return <PageShell html={html} />;
}
