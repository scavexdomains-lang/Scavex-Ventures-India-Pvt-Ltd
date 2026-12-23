import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderDivisionPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "animal-husbandry-and-cattle-feed")!;
const html = renderDivisionPage(div, DIVISIONS);

export const metadata: Metadata = buildNextMetadata(html);

export default function AnimalHusbandryAndCattleFeedPage() {
  return <PageShell html={html} />;
}
