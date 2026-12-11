import type { Metadata } from "next";
import LegalPageView from "@/components/LegalPageView";
import { getLegalPage } from "@/lib/legal";

const SLUG = "privacy";

export function generateMetadata(): Metadata {
  const p = getLegalPage(SLUG);
  return {
    title: p?.title ?? "Privacy Policy",
    description: "RFPScribe Privacy Policy.",
  };
}

export default function Page() {
  return <LegalPageView slug={SLUG} />;
}
