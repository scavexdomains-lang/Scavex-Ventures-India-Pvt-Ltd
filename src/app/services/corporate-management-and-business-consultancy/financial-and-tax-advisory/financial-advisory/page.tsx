import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "corporate-management-and-business-consultancy")!;
const sub = div.subcategories.find((s) => s.slug === "financial-and-tax-advisory")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "financial-advisory");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function FinancialAndTaxAdvisoryFinancialAdvisoryPage() {
  return <PageShell html={html} />;
}
