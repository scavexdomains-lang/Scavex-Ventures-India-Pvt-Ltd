import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "metals-and-metal-products")!;
const sub = div.subcategories.find((s) => s.slug === "metal-materials")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "fabricated-metal-products");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function MetalMaterialsFabricatedMetalProductsPage() {
  return <PageShell html={html} />;
}
