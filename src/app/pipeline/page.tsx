import type { Metadata } from "next";
import PipelineBoard from "@/components/PipelineBoard";

export const metadata: Metadata = {
  title: "Pipeline — track pursuits & deadlines | RFPScribe",
  description:
    "Track every opportunity from identify to award, with values and deadlines, on one capture board.",
  robots: { index: false, follow: true },
};

export default function PipelinePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-navy dark:text-white">Pipeline</h1>
      <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
        Your capture board. Track every pursuit from identify to award, with contract value and deadlines, so nothing
        slips. Move a card through the stages as it progresses; overdue and upcoming deadlines are flagged.
      </p>
      <div className="mt-8">
        <PipelineBoard />
      </div>
    </main>
  );
}
