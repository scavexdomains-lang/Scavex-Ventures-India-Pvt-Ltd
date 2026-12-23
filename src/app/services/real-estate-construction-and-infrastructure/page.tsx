import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderDivisionPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "real-estate-construction-and-infrastructure")!;
const html = renderDivisionPage(div, DIVISIONS);

export const metadata: Metadata = buildNextMetadata(html);

export default function RealEstateConstructionAndInfrastructurePage() {
  return <PageShell html={html} />;
}
