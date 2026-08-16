import Link from "next/link";

const footerSections = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Pricing", href: "/pricing" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "Templates", href: "/templates" },
      { label: "Compare Tools", href: "/compare" },
    ],
  },
  {
    title: "Federal Contracts",
    links: [
      { label: "Browse by Agency", href: "/agencies" },
      { label: "Browse by NAICS", href: "/naics" },
      { label: "Browse by Industry", href: "/industries" },
      { label: "Contract Vehicles", href: "/contract-vehicles" },
      { label: "Set-Asides", href: "/set-asides" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Guides", href: "/guides" },
      { label: "RFP Glossary", href: "/glossary" },
      { label: "FAR Reference", href: "/far" },
      { label: "Certifications", href: "/certifications" },
      { label: "Free Tools", href: "/tools" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Contact", href: "mailto:support@rfpscribe.com" },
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
              RFP Scribe
            </Link>
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              AI-powered proposal engine for government contractors, grant writers, and BD teams.
            </p>
          </div>
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-600 hover:text-navy dark:text-gray-400 dark:hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-border-light pt-8 dark:border-border-dark">
          <p className="text-center text-xs text-gray-400 dark:text-gray-500">
            &copy; {new Date().getFullYear()} RFP Scribe. All rights reserved. RFP Scribe is not affiliated with or endorsed by any federal agency. Content is for informational purposes only and does not constitute legal, financial, or procurement advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
