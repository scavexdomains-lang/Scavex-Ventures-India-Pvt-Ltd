import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { CORPORATE_CATEGORIES, renderCorporateItemPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const cap = CORPORATE_CATEGORIES.find((c) => c.slug === "corporate-borrowing-and-financial-guarantees")!;
const item = cap.items.find((i) => i.slug === "asset-based-financing")!;
const html = renderCorporateItemPage(cap, item);

export const metadata: Metadata = buildNextMetadata(html);

export default function CorporateBorrowingAndFinancialGuaranteesAssetBasedFinancingPage() {
  return <PageShell html={html} />;
}
