import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "real-estate-construction-and-infrastructure")!;
const sub = div.subcategories.find((s) => s.slug === "canal-and-water-infrastructure")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "water-management-equipment");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function CanalAndWaterInfrastructureWaterManagementEquipmentPage() {
  return <PageShell html={html} />;
}
