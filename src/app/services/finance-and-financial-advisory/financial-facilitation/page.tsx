import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "finance-and-financial-advisory")!;
const sub = div.subcategories.find((s) => s.slug === "financial-facilitation")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function FinanceAndFinancialAdvisoryFinancialFacilitationPage() {
  return <PageShell html={html} />;
}
