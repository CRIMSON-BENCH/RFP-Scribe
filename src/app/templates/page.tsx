import Link from "next/link";
import { templates } from "@/data/templates";
import type { Metadata } from "next";
import ServiceUpsell from "@/components/ServiceUpsell";

export const metadata: Metadata = {
  title: "Proposal & Grant Templates That Actually Win",
  description: "Free RFP response templates for government contractors, grant writers, and agencies. 40+ battle-tested templates across federal, state, and private sectors.",
};

const categories = [...new Set(templates.map((t) => t.category))];

export default function TemplatesHub() {
  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate dark:text-slate-light">Free Resource Library</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-navy dark:text-white">Proposal & Grant Templates That Actually Win</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            Battle-tested templates for federal RFPs, foundation grants, agency pitches, and enterprise SaaS deals.
            Each template includes section-by-section guidance and a generate button to draft it with AI.
          </p>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-7xl px-6">
          {categories.map((cat) => (
            <div key={cat} className="mb-12 last:mb-0">
              <h2 className="mb-6 font-display text-2xl font-bold text-navy dark:text-white">{cat}</h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {templates.filter((t) => t.category === cat).map((t) => (
                  <Link key={t.slug} href={`/templates/${t.slug}`} className="group rounded-xl border border-border-light bg-white p-6 transition hover:shadow-md dark:border-border-dark dark:bg-surface-dark">
                    <span className="inline-block rounded-full bg-sky px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate dark:bg-sky-dark dark:text-slate-light">{t.readTime}</span>
                    <h3 className="mt-3 font-semibold text-navy group-hover:text-slate dark:text-white">{t.title}</h3>
                    <p className="mt-2 text-sm text-gray-500 line-clamp-2">{t.excerpt}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-slate dark:text-slate-light">
                      Read template <span>&rarr;</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ServiceUpsell
        headline="Templates Are Just the Start"
        subheadline="Upgrade from templates to AI-generated, compliance-mapped proposals."
        services={[
          { name: "Full AI Proposal", price: "$2", desc: "Generate a complete proposal from any RFP — no templates needed.", href: "/signup" },
          { name: "Boilerplate Library", price: "$9/mo", desc: "500+ pre-written, reusable proposal sections.", href: "/services/boilerplate-library" },
          { name: "Resume Formatter", price: "$3", desc: "Format key personnel resumes to match any RFP's requirements.", href: "/services/resume-formatter" },
        ]}
      />
    </>
  );
}
