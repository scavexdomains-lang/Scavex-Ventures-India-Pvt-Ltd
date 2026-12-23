import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { CORPORATE_CATEGORIES, renderCorporateCategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const cap = CORPORATE_CATEGORIES.find((c) => c.slug === "institutional-and-charitable-contributions")!;
const html = renderCorporateCategoryPage(cap, CORPORATE_CATEGORIES);

export const metadata: Metadata = buildNextMetadata(html);

export default function InstitutionalAndCharitableContributionsPage() {
  return <PageShell html={html} />;
}
