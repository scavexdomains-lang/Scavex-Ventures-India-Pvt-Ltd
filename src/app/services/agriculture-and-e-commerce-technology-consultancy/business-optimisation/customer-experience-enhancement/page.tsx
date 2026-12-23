import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "agriculture-and-e-commerce-technology-consultancy")!;
const sub = div.subcategories.find((s) => s.slug === "business-optimisation")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "customer-experience-enhancement");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function BusinessOptimisationCustomerExperienceEnhancementPage() {
  return <PageShell html={html} />;
}
