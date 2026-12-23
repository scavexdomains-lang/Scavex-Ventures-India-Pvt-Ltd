import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { CORPORATE_CATEGORIES, renderCorporateItemPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const cap = CORPORATE_CATEGORIES.find((c) => c.slug === "international-business-operations")!;
const item = cap.items.find((i) => i.slug === "foreign-corporate-collaboration")!;
const html = renderCorporateItemPage(cap, item);

export const metadata: Metadata = buildNextMetadata(html);

export default function InternationalBusinessOperationsForeignCorporateCollaborationPage() {
  return <PageShell html={html} />;
}
