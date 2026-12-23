import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { CORPORATE_CATEGORIES, renderCorporateItemPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const cap = CORPORATE_CATEGORIES.find((c) => c.slug === "intellectual-property-and-technology-rights")!;
const item = cap.items.find((i) => i.slug === "patents")!;
const html = renderCorporateItemPage(cap, item);

export const metadata: Metadata = buildNextMetadata(html);

export default function IntellectualPropertyAndTechnologyRightsPatentsPage() {
  return <PageShell html={html} />;
}
