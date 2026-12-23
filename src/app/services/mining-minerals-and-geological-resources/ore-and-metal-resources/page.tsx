import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "mining-minerals-and-geological-resources")!;
const sub = div.subcategories.find((s) => s.slug === "ore-and-metal-resources")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function MiningMineralsAndGeologicalResourcesOreAndMetalResourcesPage() {
  return <PageShell html={html} />;
}
