import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "animal-husbandry-and-cattle-feed")!;
const sub = div.subcategories.find((s) => s.slug === "animal-husbandry")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "allied-animal-feed-products");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function AnimalHusbandryAlliedAnimalFeedProductsPage() {
  return <PageShell html={html} />;
}
