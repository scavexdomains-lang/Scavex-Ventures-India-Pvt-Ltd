import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderSubcategoryPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "film-cinema-and-entertainment")!;
const sub = div.subcategories.find((s) => s.slug === "events-and-entertainment")!;
const html = renderSubcategoryPage(div, sub);

export const metadata: Metadata = buildNextMetadata(html);

export default function FilmCinemaAndEntertainmentEventsAndEntertainmentPage() {
  return <PageShell html={html} />;
}
