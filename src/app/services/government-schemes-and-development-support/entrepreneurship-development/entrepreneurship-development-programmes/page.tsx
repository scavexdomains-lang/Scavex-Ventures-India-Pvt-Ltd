import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "government-schemes-and-development-support")!;
const sub = div.subcategories.find((s) => s.slug === "entrepreneurship-development")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "entrepreneurship-development-programmes");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function EntrepreneurshipDevelopmentEntrepreneurshipDevelopmentProgrammesPage() {
  return <PageShell html={html} />;
}
