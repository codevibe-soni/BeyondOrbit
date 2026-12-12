"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { PLANETS } from "@/lib/spaceData";

const PLANET_VISUALS: Record<string, string> = {
  mercury:
    "radial-gradient(circle at 30% 30%, #e2e8f0 0%, #94a3b8 45%, #475569 80%, #1e293b 100%)",
  venus:
    "radial-gradient(circle at 30% 30%, #fef08a 0%, #f59e0b 50%, #b45309 85%, #451a03 100%)",
  earth:
    "radial-gradient(circle at 32% 30%, #7dd3fc 0%, #2563eb 45%, #15803d 68%, #1e3a8a 90%, #090d1f 100%)",
  mars:
    "radial-gradient(circle at 30% 30%, #fdba74 0%, #ea580c 45%, #9a3412 80%, #431407 100%)",
  jupiter:
    "linear-gradient(175deg, #fde68a 0%, #d97706 25%, #fef3c7 45%, #b45309 65%, #f59e0b 85%, #78350f 100%)",
  saturn:
    "linear-gradient(170deg, #fef9c3 0%, #eab308 35%, #ca8a04 65%, #713f12 100%)",
  uranus:
    "radial-gradient(circle at 30% 30%, #cffafe 0%, #22d3ee 50%, #0e7490 85%, #083344 100%)",
  neptune:
    "radial-gradient(circle at 30% 30%, #93c5fd 0%, #2563eb 45%, #1e3a8a 80%, #0f172a 100%)",
};

export default function SolarSystemOrbits() {
  const router = useRouter();
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const hoveredPlanet = PLANETS.find((p) => p.slug === hoveredSlug) || null;

  return (
    <div className="relative mx-auto flex w-full max-w-[540px] flex-col items-center">
      {/* Compact Hover/Focus Status Pill (never clipped) */}
      <div className="mb-2 min-h-[28px] text-center">
        {hoveredPlanet ? (
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/40 bg-slate-950/90 px-3 py-1 text-xs shadow-lg">
            <span className="font-semibold text-white">{hoveredPlanet.name}</span>
            <span className="text-slate-400">·</span>
            <span className="text-sky-300">{hoveredPlanet.tagline}</span>
          </div>
        ) : (
          <p className="text-xs text-slate-400">
            Click any planet or its orbit to explore
          </p>
        )}
      </div>

      {/* Orbital Stage */}
      <div
        aria-label="Interactive Solar System"
        className="relative flex aspect-square w-full max-w-[310px] items-center justify-center rounded-full sm:max-w-[460px] lg:max-w-[540px]"
      >
        {/* Subtle nebula & starfield glow */}
        <div className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.14)_0%,rgba(56,189,248,0.05)_45%,transparent_75%)]" />

        {/* Interactive SVG Orbital Rings (fill="none" ensures inner rings are never blocked) */}
        <svg
          viewBox="0 0 400 400"
          className="absolute inset-0 z-10 h-full w-full"
          aria-hidden="false"
        >
          {PLANETS.map((planet, index) => {
            const radiusPercent = (22 + index * 9.5) / 2;
            const r = (radiusPercent / 100) * 400;
            const isHovered = hoveredSlug === planet.slug;
            return (
              <g key={planet.slug}>
                {/* Visible subtle orbital ring */}
                <circle
                  cx="200"
                  cy="200"
                  r={r}
                  fill="none"
                  stroke={isHovered ? "rgba(56, 189, 248, 0.75)" : "rgba(148, 163, 184, 0.25)"}
                  strokeWidth={isHovered ? "2" : "1"}
                  className="pointer-events-none transition-colors duration-200"
                />
                {/* Wide transparent hit-area ring for easy clicking/tapping */}
                <circle
                  cx="200"
                  cy="200"
                  r={r}
                  fill="none"
                  stroke="transparent"
                  strokeWidth="16"
                  role="link"
                  tabIndex={0}
                  aria-label={`Explore ${planet.name} orbit`}
                  onClick={() => router.push(`/planet/${planet.slug}`)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      router.push(`/planet/${planet.slug}`);
                    }
                  }}
                  onMouseEnter={() => setHoveredSlug(planet.slug)}
                  onMouseLeave={() => setHoveredSlug(null)}
                  onFocus={() => setHoveredSlug(planet.slug)}
                  onBlur={() => setHoveredSlug(null)}
                  className="cursor-pointer focus:outline-none"
                />
              </g>
            );
          })}
        </svg>

        {/* Stationary Glowing Sun */}
        <Link
          href="/solar-system"
          title="The Sun — Explore Solar System"
          aria-label="The Sun — Explore Solar System"
          className="relative z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_35%,#fef9c3_0%,#facc15_35%,#ea580c_85%,#9a3412_100%)] shadow-[0_0_32px_rgba(251,191,36,0.85)] transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:h-12 sm:w-12"
        />

        {/* 8 Orbiting Planets */}
        {PLANETS.map((planet, index) => {
          const ringPercent = 22 + index * 9.5;
          const isHovered = hoveredSlug === planet.slug;
          const visualBg = PLANET_VISUALS[planet.slug] || "";

          return (
            <div
              key={planet.slug}
              style={{
                width: `${ringPercent}%`,
                height: `${ringPercent}%`,
                animationDuration: `${planet.orbitDurationSec}s`,
              }}
              className="orbit-ring pointer-events-none absolute z-20 rounded-full"
            >
              <Link
                href={`/planet/${planet.slug}`}
                aria-label={`Explore ${planet.name}`}
                onMouseEnter={() => setHoveredSlug(planet.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                onFocus={() => setHoveredSlug(planet.slug)}
                onBlur={() => setHoveredSlug(null)}
                style={{
                  width: `${Math.max(11, Math.round(planet.sizePx * 0.85))}px`,
                  height: `${Math.max(11, Math.round(planet.sizePx * 0.85))}px`,
                  background: visualBg,
                  boxShadow: isHovered
                    ? `0 0 18px ${planet.glowColor}, inset -2px -2px 4px rgba(0,0,0,0.6)`
                    : `0 0 8px ${planet.glowColor}, inset -2px -2px 4px rgba(0,0,0,0.6)`,
                }}
                className="pointer-events-auto cursor-pointer absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform hover:scale-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                {planet.hasRing && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-1.5 w-[180%] -translate-x-1/2 -translate-y-1/2 rotate-[-18deg] rounded-full border border-amber-200/80"
                  />
                )}
                {planet.slug === "uranus" && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-1 w-[150%] -translate-x-1/2 -translate-y-1/2 rotate-[75deg] rounded-full border border-cyan-200/45"
                  />
                )}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
