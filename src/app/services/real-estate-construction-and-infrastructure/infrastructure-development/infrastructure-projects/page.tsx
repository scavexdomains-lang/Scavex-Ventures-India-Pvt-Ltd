import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "real-estate-construction-and-infrastructure")!;
const sub = div.subcategories.find((s) => s.slug === "infrastructure-development")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "infrastructure-projects");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function InfrastructureDevelopmentInfrastructureProjectsPage() {
  return <PageShell html={html} />;
}
