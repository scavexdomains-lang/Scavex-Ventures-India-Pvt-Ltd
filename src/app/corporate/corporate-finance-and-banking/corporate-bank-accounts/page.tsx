import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { CORPORATE_CATEGORIES, renderCorporateItemPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const cap = CORPORATE_CATEGORIES.find((c) => c.slug === "corporate-finance-and-banking")!;
const item = cap.items.find((i) => i.slug === "corporate-bank-accounts")!;
const html = renderCorporateItemPage(cap, item);

export const metadata: Metadata = buildNextMetadata(html);

export default function CorporateFinanceAndBankingCorporateBankAccountsPage() {
  return <PageShell html={html} />;
}
