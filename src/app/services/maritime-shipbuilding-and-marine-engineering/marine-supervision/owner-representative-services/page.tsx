import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "maritime-shipbuilding-and-marine-engineering")!;
const sub = div.subcategories.find((s) => s.slug === "marine-supervision")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "owner-representative-services");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function MarineSupervisionOwnerRepresentativeServicesPage() {
  return <PageShell html={html} />;
}
