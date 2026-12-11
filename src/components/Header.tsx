"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border-light bg-white/90 backdrop-blur-sm dark:border-border-dark dark:bg-navy-dark/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-navy dark:text-white">
          RFP Scribe
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/features" className="text-sm font-medium text-navy-light hover:text-navy dark:text-gray-300 dark:hover:text-white">Features</Link>
          <Link href="/how-it-works" className="text-sm font-medium text-navy-light hover:text-navy dark:text-gray-300 dark:hover:text-white">How It Works</Link>
          <Link href="/studio" className="text-sm font-medium text-navy-light hover:text-navy dark:text-gray-300 dark:hover:text-white">AI Studio</Link>
          <Link href="/templates" className="text-sm font-medium text-navy-light hover:text-navy dark:text-gray-300 dark:hover:text-white">Templates</Link>
          <Link href="/pricing" className="text-sm font-medium text-navy-light hover:text-navy dark:text-gray-300 dark:hover:text-white">Pricing</Link>
          <Link href="/win" className="text-sm font-medium text-navy-light hover:text-navy dark:text-gray-300 dark:hover:text-white">Federal Contracts</Link>
          <Link href="/login" className="text-sm font-medium text-navy-light hover:text-navy dark:text-gray-300 dark:hover:text-white">Sign in</Link>
          <Link
            href="/signup"
            className="rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light"
          >
            Get Started Free
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-navy dark:text-white"
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-border-light bg-white px-6 py-4 md:hidden dark:border-border-dark dark:bg-navy-dark">
          <div className="flex flex-col gap-4">
            <Link href="/features" className="text-sm font-medium text-navy dark:text-gray-300" onClick={() => setOpen(false)}>Features</Link>
            <Link href="/how-it-works" className="text-sm font-medium text-navy dark:text-gray-300" onClick={() => setOpen(false)}>How It Works</Link>
            <Link href="/studio" className="text-sm font-medium text-navy dark:text-gray-300" onClick={() => setOpen(false)}>AI Studio</Link>
            <Link href="/templates" className="text-sm font-medium text-navy dark:text-gray-300" onClick={() => setOpen(false)}>Templates</Link>
            <Link href="/pricing" className="text-sm font-medium text-navy dark:text-gray-300" onClick={() => setOpen(false)}>Pricing</Link>
            <Link href="/win" className="text-sm font-medium text-navy dark:text-gray-300" onClick={() => setOpen(false)}>Federal Contracts</Link>
            <Link href="/login" className="text-sm font-medium text-navy dark:text-gray-300" onClick={() => setOpen(false)}>Sign in</Link>
            <Link
              href="/signup"
              className="rounded-lg bg-navy px-5 py-2.5 text-center text-sm font-semibold text-white dark:bg-slate"
              onClick={() => setOpen(false)}
            >
              Get Started Free
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
