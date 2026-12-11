import type { Metadata } from "next";
import LegalPageView from "@/components/LegalPageView";
import { getLegalPage } from "@/lib/legal";

const SLUG = "terms";

export function generateMetadata(): Metadata {
  const p = getLegalPage(SLUG);
  return {
    title: p?.title ?? "Terms of Service",
    description: "RFPScribe Terms of Service.",
  };
}

export default function Page() {
  return <LegalPageView slug={SLUG} />;
}
