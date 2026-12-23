import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "industrial-waste-management-and-recycling")!;
const sub = div.subcategories.find((s) => s.slug === "waste-collection")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "satellite-related-waste-collection");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function WasteCollectionSatelliteRelatedWasteCollectionPage() {
  return <PageShell html={html} />;
}
