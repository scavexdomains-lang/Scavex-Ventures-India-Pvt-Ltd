import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "corporate-lobbying-and-government-relations")!;
const sub = div.subcategories.find((s) => s.slug === "corporate-lobbying")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "corporate-interest-representation");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function CorporateLobbyingCorporateInterestRepresentationPage() {
  return <PageShell html={html} />;
}
