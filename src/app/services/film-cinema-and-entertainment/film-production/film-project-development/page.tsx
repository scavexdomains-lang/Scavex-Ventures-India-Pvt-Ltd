import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "film-cinema-and-entertainment")!;
const sub = div.subcategories.find((s) => s.slug === "film-production")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "film-project-development");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function FilmProductionFilmProjectDevelopmentPage() {
  return <PageShell html={html} />;
}
