import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "medical-equipment-and-surgical-products")!;
const sub = div.subcategories.find((s) => s.slug === "medicinal-products")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "medicinal-molecules");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function MedicinalProductsMedicinalMoleculesPage() {
  return <PageShell html={html} />;
}
