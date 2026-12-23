import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "government-schemes-and-development-support")!;
const sub = div.subcategories.find((s) => s.slug === "central-government-schemes")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function GovernmentSchemesAndDevelopmentSupportCentralGovernmentSchemesPage() {
  return <PageShell html={html} />;
}
