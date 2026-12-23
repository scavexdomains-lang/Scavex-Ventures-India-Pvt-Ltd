import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "sports-yoga-and-wellness-management")!;
const sub = div.subcategories.find((s) => s.slug === "yoga-services")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "yoga-consultancy");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function YogaServicesYogaConsultancyPage() {
  return <PageShell html={html} />;
}
