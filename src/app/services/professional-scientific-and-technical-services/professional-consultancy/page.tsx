import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "professional-scientific-and-technical-services")!;
const sub = div.subcategories.find((s) => s.slug === "professional-consultancy")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function ProfessionalScientificAndTechnicalServicesProfessionalConsultancyPage() {
  return <PageShell html={html} />;
}
