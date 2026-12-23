import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "josiyar-in-astrology-and-spiritual-platform")!;
const sub = div.subcategories.find((s) => s.slug === "astrology-products")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function JosiyarInAstrologyAndSpiritualPlatformAstrologyProductsPage() {
  return <PageShell html={html} />;
}
