import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { DIVISIONS, renderServiceDetailPage } from "@/data/index";
import { buildNextMetadata } from "@/layout/next-adapter";

const div = DIVISIONS.find((d) => d.slug === "maritime-shipbuilding-and-marine-engineering")!;
const sub = div.subcategories.find((s) => s.slug === "classification-and-compliance")!;
const itemIdx = sub.items.findIndex((i) => i.slug === "indian-register-of-shipping-irs");
const html = renderServiceDetailPage(div, sub, sub.items[itemIdx], itemIdx);

export const metadata: Metadata = MetadataOverride();
function MetadataOverride(): Metadata {
  return buildNextMetadata(html);
}

export default function ClassificationAndComplianceIndianRegisterOfShippingIrsPage() {
  return <PageShell html={html} />;
}
