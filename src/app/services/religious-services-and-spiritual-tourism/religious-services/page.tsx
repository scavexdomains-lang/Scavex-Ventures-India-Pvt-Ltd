import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "religious-services-and-spiritual-tourism")!;
const sub = div.subcategories.find((s) => s.slug === "religious-services")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function ReligiousServicesAndSpiritualTourismReligiousServicesPage() {
  return <PageShell html={html} />;
}
