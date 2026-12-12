import Link from "next/link";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Explore", href: "#explore" },
  { label: "Discoveries", href: "#explore" },
  { label: "Research", href: "#research" },
];

export default function Footer() {
  return (
    <footer
      id="about"
      className="border-t border-slate-800/70 bg-[#040612] py-12"
    >
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div className="max-w-md">
          <Link
            href="#home"
            className="text-lg font-semibold tracking-tight text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Beyond<span className="text-sky-400">Orbit</span>
          </Link>
          <p className="mt-2 text-sm text-slate-400">
            Explore Beyond. Discover More. An AI-powered space exploration and
            research platform built for curious minds.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-6">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-md text-sm text-slate-400 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
