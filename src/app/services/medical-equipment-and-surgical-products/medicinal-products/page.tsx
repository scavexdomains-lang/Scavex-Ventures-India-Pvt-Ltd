import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "medical-equipment-and-surgical-products")!;
const sub = div.subcategories.find((s) => s.slug === "medicinal-products")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function MedicalEquipmentAndSurgicalProductsMedicinalProductsPage() {
  return <PageShell html={html} />;
}
