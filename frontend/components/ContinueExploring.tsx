import Link from "next/link";

export interface ContinueLink {
  title: string;
  description: string;
  href: string;
}

interface ContinueExploringProps {
  items: ContinueLink[];
}

export default function ContinueExploring({ items }: ContinueExploringProps) {
  return (
    <section
      aria-labelledby="continue-exploring-heading"
      className="border-t border-slate-800/60 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="continue-exploring-heading"
          className="text-xl font-bold tracking-tight text-white sm:text-2xl"
        >
          Continue Exploring
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-sky-500/40 hover:bg-slate-900/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <div>
                <h3 className="text-lg font-semibold text-white group-hover:text-sky-300">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300">{item.description}</p>
              </div>
              <span className="mt-4 inline-flex items-center text-sm font-semibold text-sky-400">
                Explore More →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
