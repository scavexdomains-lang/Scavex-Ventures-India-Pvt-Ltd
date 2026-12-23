import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { CORPORATE_CATEGORIES, renderCorporateItemPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const cap = CORPORATE_CATEGORIES.find((c) => c.slug === "business-acquisition-and-corporate-expansion")!;
const item = cap.items.find((i) => i.slug === "corporate-integration")!;
const html = renderCorporateItemPage(cap, item);

export const metadata: Metadata = buildNextMetadata(html);

export default function BusinessAcquisitionAndCorporateExpansionCorporateIntegrationPage() {
  return <PageShell html={html} />;
}
