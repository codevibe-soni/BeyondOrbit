import Link from "next/link";
import BackButton from "@/components/BackButton";

interface PageHeaderProps {
  title: string;
  description: string;
  badge?: string;
  breadcrumbLabel: string;
}

export default function PageHeader({
  title,
  description,
  badge,
  breadcrumbLabel,
}: PageHeaderProps) {
  return (
    <section className="border-b border-slate-800/60 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <BackButton />
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-slate-400">
          <Link
            href="/"
            className="rounded hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-sky-400">{breadcrumbLabel}</span>
        </nav>

        {badge && (
          <p className="mb-3 inline-flex items-center rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-sky-300">
            {badge}
          </p>
        )}

        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
