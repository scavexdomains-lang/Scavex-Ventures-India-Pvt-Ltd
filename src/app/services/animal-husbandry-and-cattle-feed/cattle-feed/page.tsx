import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "animal-husbandry-and-cattle-feed")!;
const sub = div.subcategories.find((s) => s.slug === "cattle-feed")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function AnimalHusbandryAndCattleFeedCattleFeedPage() {
  return <PageShell html={html} />;
}
