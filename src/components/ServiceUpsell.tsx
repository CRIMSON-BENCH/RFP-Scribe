import Link from "next/link";

interface ServiceCard {
  name: string;
  price: string;
  desc: string;
  href: string;
}

interface ServiceUpsellProps {
  headline?: string;
  subheadline?: string;
  services: ServiceCard[];
}

export default function ServiceUpsell({
  headline = "Tools That Help You Win",
  subheadline = "Pair this guide with AI-powered services built for government contractors.",
  services,
}: ServiceUpsellProps) {
  return (
    <section data-commerce className="bg-warm py-12 dark:bg-navy-dark/50">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="font-display text-xl font-bold text-navy dark:text-white">{headline}</h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{subheadline}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group flex flex-col rounded-xl border border-border-light bg-white p-5 transition hover:border-slate hover:shadow-md dark:border-border-dark dark:bg-surface-dark dark:hover:border-slate-light"
            >
              <div className="flex items-start justify-between">
                <h3 className="text-sm font-bold text-navy group-hover:text-slate dark:text-white">{s.name}</h3>
                <span className="ml-2 shrink-0 rounded-full bg-navy px-2.5 py-0.5 text-xs font-bold text-white dark:bg-slate">{s.price}</span>
              </div>
              <p className="mt-2 flex-1 text-xs text-gray-500 dark:text-gray-400">{s.desc}</p>
              <span className="mt-3 text-xs font-semibold text-slate dark:text-slate-light">Learn more &rarr;</span>
            </Link>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link href="/services" className="text-sm font-medium text-slate hover:underline dark:text-slate-light">
            See all 30+ services &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
