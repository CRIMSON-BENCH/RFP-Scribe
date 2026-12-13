/**
 * Shown directly beneath every AI-generated output (BUILD-SPEC §3.6 rider,
 * mother-session: AiDisclaimer on outputs). Server-safe, no state.
 */
export default function AiDisclaimer({ className = "" }: { className?: string }) {
  return (
    <p
      className={`mt-3 rounded-md border border-border-light bg-warm px-3 py-2 text-[11px] leading-relaxed text-gray-500 dark:border-border-dark dark:bg-navy-dark/40 dark:text-gray-400 ${className}`}
    >
      <strong>AI-generated draft.</strong> Review every output for accuracy, completeness, and
      compliance with the current FAR/DFARS, the specific solicitation or NOFO, and your own
      records before you rely on it or submit it. RFPScribe does not guarantee any award and is
      not affiliated with or endorsed by any government agency. Not legal, financial, or
      procurement advice.
    </p>
  );
}
