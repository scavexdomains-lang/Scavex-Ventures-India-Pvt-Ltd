import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "medical-equipment-and-surgical-products")!;
const sub = div.subcategories.find((s) => s.slug === "surgical-products")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "surgical-equipment");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function SurgicalProductsSurgicalEquipmentPage() {
  return <PageShell html={html} />;
}
