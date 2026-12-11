import type { Metadata } from "next";
import LegalPageView from "@/components/LegalPageView";
import { getLegalPage } from "@/lib/legal";

const SLUG = "refunds";

export function generateMetadata(): Metadata {
  const p = getLegalPage(SLUG);
  return { title: p?.title ?? "Refund Policy", description: "RFPScribe Refund Policy." };
}

export default function Page() {
  return <LegalPageView slug={SLUG} />;
}
