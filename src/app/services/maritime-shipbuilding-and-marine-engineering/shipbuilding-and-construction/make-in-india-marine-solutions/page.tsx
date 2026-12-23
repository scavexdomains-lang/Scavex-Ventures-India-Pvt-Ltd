import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "maritime-shipbuilding-and-marine-engineering")!;
const sub = div.subcategories.find((s) => s.slug === "shipbuilding-and-construction")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "make-in-india-marine-solutions");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function ShipbuildingAndConstructionMakeInIndiaMarineSolutionsPage() {
  return <PageShell html={html} />;
}
