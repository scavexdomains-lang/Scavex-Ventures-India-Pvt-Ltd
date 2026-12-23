import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { CORPORATE_CATEGORIES, renderCorporateCategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const cap = CORPORATE_CATEGORIES.find((c) => c.slug === "international-business-operations")!;
const html = renderCorporateCategoryPage(cap, CORPORATE_CATEGORIES);

export const metadata: Metadata = buildNextMetadata(html);

export default function InternationalBusinessOperationsPage() {
  return <PageShell html={html} />;
}
