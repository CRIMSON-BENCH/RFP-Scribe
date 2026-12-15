"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { cbHaptic } from "@crimson-bench/core";

type NavLink = { label: string; href: string };

const GOVCON: NavLink[] = [
  { label: "Grants (how to win)", href: "/grants" },
  { label: "Browse by Agency", href: "/agencies" },
  { label: "Browse by NAICS", href: "/naics" },
  { label: "Set-Asides", href: "/set-asides" },
  { label: "Contract Vehicles", href: "/contract-vehicles" },
  { label: "FAR Reference", href: "/far" },
  { label: "Industries", href: "/industries" },
  { label: "Certifications", href: "/certifications" },
];

const RESOURCES: NavLink[] = [
  { label: "Guides", href: "/guides" },
  { label: "RFP Glossary", href: "/glossary" },
  { label: "Free Tools", href: "/tools" },
  { label: "Compare Tools", href: "/compare" },
  { label: "Win by State", href: "/win" },
  { label: "Blog", href: "/blog" },
];

const TOP: NavLink[] = [
  { label: "Radar", href: "/radar" },
  { label: "AI Studio", href: "/studio" },
  { label: "Catalog", href: "/catalog" },
  { label: "Pricing", href: "/pricing" },
];

function Dropdown({ label, links }: { label: string; links: NavLink[] }) {
  return (
    <div className="group relative">
      <button className="flex items-center gap-1 text-sm font-medium text-navy-light hover:text-navy dark:text-gray-300 dark:hover:text-white">
        {label}
        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" /></svg>
      </button>
      <div className="invisible absolute left-0 top-full z-50 w-56 translate-y-1 rounded-xl border border-border-light bg-white p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 dark:border-border-dark dark:bg-surface-dark">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="block rounded-lg px-3 py-2 text-sm text-navy-light hover:bg-warm hover:text-navy dark:text-gray-300 dark:hover:bg-navy-light dark:hover:text-white">
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="app-header sticky top-0 z-50 border-b border-border-light bg-white/90 backdrop-blur-sm dark:border-border-dark dark:bg-navy-dark/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-navy dark:text-white">
          RFP<span className="text-slate dark:text-slate-light">Scribe</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          <Dropdown label="Government Contracting" links={GOVCON} />
          <Dropdown label="Resources" links={RESOURCES} />
          {TOP.map((l) => (
            <Link key={l.href} data-commerce={l.href === "/pricing" ? "" : undefined} href={l.href} className="text-sm font-medium text-navy-light hover:text-navy dark:text-gray-300 dark:hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Link href="/login" className="text-sm font-medium text-navy-light hover:text-navy dark:text-gray-300 dark:hover:text-white">Sign in</Link>
          <Link href="/signup" className="rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light">
            Get Started Free
          </Link>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button onClick={() => setOpen(!open)} className="p-2 text-navy dark:text-white" aria-label="Toggle menu" aria-expanded={open}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="max-h-[80vh] overflow-y-auto border-t border-border-light bg-white px-6 py-4 lg:hidden dark:border-border-dark dark:bg-navy-dark">
          <div className="flex flex-col gap-1">
            {TOP.map((l) => (
              <Link key={l.href} data-commerce={l.href === "/pricing" ? "" : undefined} href={l.href} className="rounded-lg px-2 py-2 text-sm font-semibold text-navy dark:text-white" onClick={() => setOpen(false)}>{l.label}</Link>
            ))}
            <p className="mt-3 px-2 text-xs font-semibold uppercase tracking-wider text-gray-400">Government Contracting</p>
            {GOVCON.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-lg px-2 py-2 text-sm text-navy-light dark:text-gray-300" onClick={() => setOpen(false)}>{l.label}</Link>
            ))}
            <p className="mt-3 px-2 text-xs font-semibold uppercase tracking-wider text-gray-400">Resources</p>
            {RESOURCES.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-lg px-2 py-2 text-sm text-navy-light dark:text-gray-300" onClick={() => setOpen(false)}>{l.label}</Link>
            ))}
            <div className="mt-4 flex flex-col gap-2 border-t border-border-light pt-4 dark:border-border-dark">
              <Link href="/login" className="rounded-lg px-2 py-2 text-sm font-medium text-navy dark:text-gray-300" onClick={() => setOpen(false)}>Sign in</Link>
              <Link href="/signup" className="rounded-lg bg-navy px-5 py-2.5 text-center text-sm font-semibold text-white dark:bg-slate" onClick={() => { setOpen(false); cbHaptic("light"); }}>Get Started Free</Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
