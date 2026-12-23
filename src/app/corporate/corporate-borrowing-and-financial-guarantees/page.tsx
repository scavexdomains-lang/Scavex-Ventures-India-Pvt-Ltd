import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { CORPORATE_CATEGORIES, renderCorporateCategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const cap = CORPORATE_CATEGORIES.find((c) => c.slug === "corporate-borrowing-and-financial-guarantees")!;
const html = renderCorporateCategoryPage(cap, CORPORATE_CATEGORIES);

export const metadata: Metadata = buildNextMetadata(html);

export default function CorporateBorrowingAndFinancialGuaranteesPage() {
  return <PageShell html={html} />;
}
