import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "josiyar-in-astrology-and-spiritual-platform")!;
const sub = div.subcategories.find((s) => s.slug === "online-astrology")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "online-astrology-consultation");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function OnlineAstrologyOnlineAstrologyConsultationPage() {
  return <PageShell html={html} />;
}
