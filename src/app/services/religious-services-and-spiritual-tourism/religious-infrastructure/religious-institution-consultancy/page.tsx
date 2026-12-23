import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "religious-services-and-spiritual-tourism")!;
const sub = div.subcategories.find((s) => s.slug === "religious-infrastructure")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "religious-institution-consultancy");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function ReligiousInfrastructureReligiousInstitutionConsultancyPage() {
  return <PageShell html={html} />;
}
