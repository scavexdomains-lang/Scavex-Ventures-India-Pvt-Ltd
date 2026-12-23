import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "textile-industry-and-textile-machinery")!;
const sub = div.subcategories.find((s) => s.slug === "textile-trade-and-distribution")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "textile-distribution");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function TextileTradeAndDistributionTextileDistributionPage() {
  return <PageShell html={html} />;
}
