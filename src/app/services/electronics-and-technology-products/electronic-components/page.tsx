import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "electronics-and-technology-products")!;
const sub = div.subcategories.find((s) => s.slug === "electronic-components")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function ElectronicsAndTechnologyProductsElectronicComponentsPage() {
  return <PageShell html={html} />;
}
