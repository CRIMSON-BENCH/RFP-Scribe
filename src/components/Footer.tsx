import Link from "next/link";
import { PoweredByCrimsonBench } from "@crimson-bench/core/branding";
import { CROSS_APP_LINKS, RIDER_SHORT, xlink } from "@/lib/app";

const footerSections = [
  {
    title: "Product",
    links: [
      { label: "AI Studio", href: "/studio" },
      { label: "Pipeline", href: "/pipeline" },
      { label: "Org Brain", href: "/org-brain" },
      { label: "Catalog", href: "/catalog" },
      { label: "Pricing", href: "/pricing" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "Templates", href: "/templates" },
    ],
  },
  {
    title: "Contracts & Grants",
    links: [
      { label: "Opportunity Radar", href: "/radar" },
      { label: "Grants (how to win)", href: "/grants" },
      { label: "Browse by Agency", href: "/agencies" },
      { label: "Browse by NAICS", href: "/naics" },
      { label: "Contract Vehicles", href: "/contract-vehicles" },
      { label: "Set-Asides", href: "/set-asides" },
      { label: "Win by State", href: "/win" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Guides", href: "/guides" },
      { label: "RFP Glossary", href: "/glossary" },
      { label: "FAR Reference", href: "/far" },
      { label: "Certifications", href: "/certifications" },
      { label: "Blog", href: "/blog" },
      { label: "Developers / API", href: "/developers" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
      { label: "License", href: "/license" },
      { label: "Cookies", href: "/cookies" },
      { label: "Acceptable Use", href: "/acceptable-use" },
      { label: "Refunds", href: "/refunds" },
      { label: "DMCA", href: "/dmca" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border-light bg-white dark:border-border-dark dark:bg-navy-dark">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-lg font-bold text-navy dark:text-white">
              RFP<span className="text-slate dark:text-slate-light">Scribe</span>
            </Link>
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              AI proposal, grant, and capture tools for government contractors and grant writers — affordable for SMBs.
            </p>
            <div className="mt-4">
              <PoweredByCrimsonBench href="https://crimsonbench.com" />
            </div>
          </div>
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {section.links.map((link) => (
                  <li key={link.href} data-commerce={link.href === "/pricing" ? "" : undefined}>
                    <Link href={link.href} className="text-sm text-gray-600 hover:text-navy dark:text-gray-400 dark:hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border-light pt-8 dark:border-border-dark">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Crimson Bench network</span>
          {CROSS_APP_LINKS.map((l) => (
            <a key={l.href} href={xlink(l.href, "footer")} className="text-xs text-gray-500 hover:text-navy dark:text-gray-400 dark:hover:text-white">
              {l.label}
            </a>
          ))}
        </div>

        <div className="mt-8 border-t border-border-light pt-6 dark:border-border-dark">
          <p className="text-center text-xs leading-relaxed text-gray-400 dark:text-gray-500">
            &copy; {new Date().getFullYear()} RFPScribe, a Crimson Bench company. {RIDER_SHORT}
          </p>
        </div>
      </div>
    </footer>
  );
}
