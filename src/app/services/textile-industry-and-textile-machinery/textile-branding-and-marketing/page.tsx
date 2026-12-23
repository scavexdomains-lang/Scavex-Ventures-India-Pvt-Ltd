import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "textile-industry-and-textile-machinery")!;
const sub = div.subcategories.find((s) => s.slug === "textile-branding-and-marketing")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function TextileIndustryAndTextileMachineryTextileBrandingAndMarketingPage() {
  return <PageShell html={html} />;
}
