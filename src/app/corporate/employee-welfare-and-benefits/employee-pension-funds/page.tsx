import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { CORPORATE_CATEGORIES, renderCorporateItemPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const cap = CORPORATE_CATEGORIES.find((c) => c.slug === "employee-welfare-and-benefits")!;
const item = cap.items.find((i) => i.slug === "employee-pension-funds")!;
const html = renderCorporateItemPage(cap, item);

export const metadata: Metadata = buildNextMetadata(html);

export default function EmployeeWelfareAndBenefitsEmployeePensionFundsPage() {
  return <PageShell html={html} />;
}
