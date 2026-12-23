import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "political-consulting-and-public-affairs")!;
const sub = div.subcategories.find((s) => s.slug === "public-relations-and-communication")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function PoliticalConsultingAndPublicAffairsPublicRelationsAndCommunicationPage() {
  return <PageShell html={html} />;
}
