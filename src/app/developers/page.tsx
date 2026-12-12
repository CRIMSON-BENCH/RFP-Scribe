import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, RIDER_SHORT } from "@/lib/app";

export const metadata: Metadata = {
  title: "Developers — API, MCP Server & Plugins",
  description:
    "Build on RFPScribe: a keyed, metered REST API, an MCP server for AI agents, a Claude connector, and Chrome (SAM.gov) + WordPress plugins.",
};

function Code({ children }: { children: string }) {
  return (
    <pre className="mt-3 overflow-x-auto rounded-xl border border-border-light bg-white p-4 text-xs leading-relaxed text-navy dark:border-border-dark dark:bg-surface-dark dark:text-gray-200">
      {children}
    </pre>
  );
}

export default function DevelopersPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="font-display text-4xl font-bold text-navy dark:text-white">Developers</h1>
      <p className="mt-3 text-gray-600 dark:text-gray-300">
        Feed RFPScribe into your GovCon CRM, your agents, or your site. Everything is keyed and
        metered against your token balance — exactly like the app. Create a key under{" "}
        <Link href="/account" className="text-slate underline dark:text-slate-light">Account</Link>.
      </p>

      <h2 className="mt-10 font-display text-2xl font-bold text-navy dark:text-white">Authentication</h2>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Send your key as a bearer token on every request.</p>
      <Code>{`Authorization: Bearer rfp_sk_xxxxxxxxxxxxxxxxxxxxxxxx`}</Code>

      <h2 className="mt-10 font-display text-2xl font-bold text-navy dark:text-white">REST API</h2>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Base URL <code>{SITE_URL}/api/v1</code></p>
      <Code>{`# Search live opportunities (free — no tokens)
curl "${SITE_URL}/api/v1/opportunities?q=cloud&naics=541512&profile=FedRAMP+small+business" \\
  -H "Authorization: Bearer $RFP_KEY"

# Run a metered tool (spends your tokens; free preview if none)
curl -X POST "${SITE_URL}/api/v1/tools/compliance-matrix" \\
  -H "Authorization: Bearer $RFP_KEY" \\
  -H "content-type: application/json" \\
  -d '{"rfpText":"The contractor shall ..."}'

# Account: plan + token balance
curl "${SITE_URL}/api/v1/account" -H "Authorization: Bearer $RFP_KEY"`}</Code>
      <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
        Tools: <code>compliance-matrix</code>, <code>draft</code>, <code>win-loss</code>,{" "}
        <code>teaming</code>, <code>opportunities</code>, <code>red-team</code>.
      </p>

      <h2 className="mt-10 font-display text-2xl font-bold text-navy dark:text-white">MCP server &amp; Claude connector</h2>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
        Add RFPScribe to Claude (or any MCP client) as an HTTP connector. All six tools appear as
        MCP tools, keyed and metered.
      </p>
      <Code>{`Connector URL:  ${SITE_URL}/api/mcp
Auth header:    Authorization: Bearer $RFP_KEY
Methods:        initialize · tools/list · tools/call`}</Code>

      <h2 className="mt-10 font-display text-2xl font-bold text-navy dark:text-white">Chrome extension (SAM.gov)</h2>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
        A one-click &ldquo;Score this opportunity&rdquo; button on SAM.gov that calls your API key.
        Source ships in the repo under <code>extensions/chrome-samgov</code> — load it unpacked, or
        install from the Chrome Web Store at launch.
      </p>

      <h2 className="mt-10 font-display text-2xl font-bold text-navy dark:text-white">WordPress plugin</h2>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
        Embed a live opportunity feed on any WordPress site with the{" "}
        <code>[rfpscribe_opportunities]</code> shortcode. Source ships under{" "}
        <code>extensions/wordpress/rfpscribe</code>.
      </p>

      <p className="mt-12 text-xs leading-relaxed text-gray-400">{RIDER_SHORT}</p>
    </section>
  );
}
