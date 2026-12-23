import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "josiyar-in-astrology-and-spiritual-platform")!;
const sub = div.subcategories.find((s) => s.slug === "spiritual-services")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "spiritual-wellness");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function SpiritualServicesSpiritualWellnessPage() {
  return <PageShell html={html} />;
}
