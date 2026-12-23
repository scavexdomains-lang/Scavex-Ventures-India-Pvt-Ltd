import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "maritime-shipbuilding-and-marine-engineering")!;
const sub = div.subcategories.find((s) => s.slug === "classification-and-compliance")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function MaritimeShipbuildingAndMarineEngineeringClassificationAndCompliancePage() {
  return <PageShell html={html} />;
}
