import type { Metadata } from "next";
import LegalPageView from "@/components/LegalPageView";
import { getLegalPage } from "@/lib/legal";

const SLUG = "acceptable-use";

export function generateMetadata(): Metadata {
  const p = getLegalPage(SLUG);
  return { title: p?.title ?? "Acceptable Use Policy", description: "RFPScribe Acceptable Use Policy." };
}

export default function Page() {
  return <LegalPageView slug={SLUG} />;
}
