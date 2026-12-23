import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "cryptocurrency-and-blockchain-solutions")!;
const sub = div.subcategories.find((s) => s.slug === "blockchain-development")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function CryptocurrencyAndBlockchainSolutionsBlockchainDevelopmentPage() {
  return <PageShell html={html} />;
}
