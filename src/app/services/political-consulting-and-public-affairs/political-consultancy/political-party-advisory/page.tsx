import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "political-consulting-and-public-affairs")!;
const sub = div.subcategories.find((s) => s.slug === "political-consultancy")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "political-party-advisory");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function PoliticalConsultancyPoliticalPartyAdvisoryPage() {
  return <PageShell html={html} />;
}
