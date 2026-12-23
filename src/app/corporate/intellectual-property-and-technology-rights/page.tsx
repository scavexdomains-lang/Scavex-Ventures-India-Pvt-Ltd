import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { CORPORATE_CATEGORIES, renderCorporateCategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const cap = CORPORATE_CATEGORIES.find((c) => c.slug === "intellectual-property-and-technology-rights")!;
const html = renderCorporateCategoryPage(cap, CORPORATE_CATEGORIES);

export const metadata: Metadata = buildNextMetadata(html);

export default function IntellectualPropertyAndTechnologyRightsPage() {
  return <PageShell html={html} />;
}
