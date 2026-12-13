import type { Metadata } from "next";
import LegalPageView from "@/components/LegalPageView";
import { getLegalPage } from "@/lib/legal";

const SLUG = "dmca";

export function generateMetadata(): Metadata {
  const p = getLegalPage(SLUG);
  return { title: p?.title ?? "DMCA Policy", description: "RFPScribe DMCA / copyright policy." };
}

export default function Page() {
  return <LegalPageView slug={SLUG} />;
}
