import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { CORPORATE_CATEGORIES, renderCorporateItemPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const cap = CORPORATE_CATEGORIES.find((c) => c.slug === "institutional-and-charitable-contributions")!;
const item = cap.items.find((i) => i.slug === "public-welfare-contributions")!;
const html = renderCorporateItemPage(cap, item);

export const metadata: Metadata = buildNextMetadata(html);

export default function InstitutionalAndCharitableContributionsPublicWelfareContributionsPage() {
  return <PageShell html={html} />;
}
