import type { Metadata } from "next";
import LegalPageView from "@/components/LegalPageView";
import { getLegalPage } from "@/lib/legal";

const SLUG = "cookies";

export function generateMetadata(): Metadata {
  const p = getLegalPage(SLUG);
  return { title: p?.title ?? "Cookie Policy", description: "RFPScribe Cookie Policy." };
}

export default function Page() {
  return <LegalPageView slug={SLUG} />;
}
