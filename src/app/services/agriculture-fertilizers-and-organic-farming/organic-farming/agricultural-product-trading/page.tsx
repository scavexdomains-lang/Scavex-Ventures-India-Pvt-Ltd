import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "agriculture-fertilizers-and-organic-farming")!;
const sub = div.subcategories.find((s) => s.slug === "organic-farming")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "agricultural-product-trading");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function OrganicFarmingAgriculturalProductTradingPage() {
  return <PageShell html={html} />;
}
