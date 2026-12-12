import Link from "next/link";

const footerLinks = [
  { label: "Discoveries", href: "/discoveries" },
  { label: "Solar System", href: "/solar-system" },
  { label: "Missions", href: "/missions" },
  { label: "Asteroids", href: "/asteroids" },
];

export default function Footer() {
  return (
    <footer className="hidden border-t border-slate-800/70 bg-[#080B14] py-10 md:block">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="max-w-md">
            <Link
              href="/"
              className="text-base font-semibold tracking-tight text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Beyond<span className="text-sky-400">Orbit</span>
            </Link>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              BeyondOrbit is your space to explore the universe, understand
              cosmic phenomena, and discover the science shaping our
              understanding of space.
            </p>
            <p className="mt-1.5 font-mono text-[11px] text-sky-400/80">
              Explore Beyond. Discover More.
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:items-end">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap gap-x-6 gap-y-2"
            >
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-md text-xs font-medium text-slate-300 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <p className="text-[11px] text-slate-500">
              Scientific data &amp; imagery attributed to NASA, ISRO, ESA, JAXA,
              and international space research archives.
            </p>
            <p className="text-[11px] text-slate-500">
              © 2026 BeyondOrbit. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
