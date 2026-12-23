import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "finance-and-financial-advisory")!;
const sub = div.subcategories.find((s) => s.slug === "financial-advisory")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "financial-advisory-services");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function FinancialAdvisoryFinancialAdvisoryServicesPage() {
  return <PageShell html={html} />;
}
