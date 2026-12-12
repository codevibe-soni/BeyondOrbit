"use client";

import { useState } from "react";
import type { PlanetInfo } from "@/lib/spaceData";
import BackButton from "@/components/BackButton";

interface PlanetExperienceProps {
  planet: PlanetInfo;
}

export default function PlanetExperience({ planet }: PlanetExperienceProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "atmosphere" | "composition" | "missions"
  >("atmosphere");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const metrics = [
    { label: "Distance from Sun", value: planet.distanceFromSun },
    { label: "Orbital Period", value: planet.orbitalPeriod },
    { label: "Rotation Period", value: planet.dayLength },
    { label: "Diameter", value: planet.diameter },
    { label: "Mass", value: planet.mass },
    { label: "Surface Gravity", value: planet.gravity },
    { label: "Temperature", value: planet.temperature },
    { label: "Known Moons", value: planet.moons },
  ];

  const activeLightboxImage =
    lightboxIndex !== null ? planet.gallery[lightboxIndex] : null;

  return (
    <div>
      {/* 1. Cinematic Planet Hero */}
      <section className="relative overflow-hidden border-b border-slate-800/60 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <BackButton />
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-sky-300">
                Planet #{planet.order}
              </span>
              <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-purple-300">
                {planet.classification}
              </span>
            </div>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {planet.name}
            </h1>
            <p className="mt-2 text-lg font-medium text-sky-300">
              {planet.tagline}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {planet.description}
            </p>

            <a
              href="#planet-telemetry"
              className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-sky-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:from-sky-400 hover:to-purple-500"
            >
              Explore This Planet ↓
            </a>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-3xl border border-slate-800 bg-[#050816] shadow-2xl">
              {!heroImgError ? (
                <img
                  src={planet.heroImage.url}
                  alt={planet.heroImage.caption}
                  onError={() => setHeroImgError(true)}
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center bg-slate-950 p-8">
                  <div
                    style={{ boxShadow: `0 0 70px ${planet.glowColor}` }}
                    className={`h-44 w-44 rounded-full bg-gradient-to-br ${planet.color}`}
                  />
                </div>
              )}
              <figcaption className="border-t border-slate-800/80 bg-slate-950/80 px-4 py-3 text-xs text-slate-300">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-sky-300">
                    {planet.heroImage.type} · {planet.heroImage.mission}
                  </span>
                  <span className="text-slate-400">{planet.heroImage.credit}</span>
                </div>
                <p className="mt-1 text-slate-300">{planet.heroImage.caption}</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. Telemetry & Earth Comparison */}
      <section
        id="planet-telemetry"
        className="border-b border-slate-800/60 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Planetary Telemetry
          </h2>

          <dl className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-slate-800 bg-slate-900/60 p-4"
              >
                <dt className="text-[11px] uppercase tracking-wider text-slate-400">
                  {m.label}
                </dt>
                <dd className="mt-1 break-words text-sm font-semibold text-white sm:text-base">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Earth Comparison */}
          <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
            <h3 className="text-base font-semibold text-white">
              Compared to Earth
            </h3>
            <div className="mt-4 grid gap-6 sm:grid-cols-2">
              <div>
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Diameter</span>
                  <span className="font-mono text-sky-300">
                    {planet.earthComparison.diameterRatio}× Earth
                  </span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-800">
                  <div
                    style={{
                      width: `${Math.min(100, Math.max(6, planet.earthComparison.diameterRatio * 20))}%`,
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 to-purple-500"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Surface Gravity</span>
                  <span className="font-mono text-purple-300">
                    {planet.earthComparison.gravityRatio}× Earth
                  </span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-800">
                  <div
                    style={{
                      width: `${Math.min(100, Math.max(8, planet.earthComparison.gravityRatio * 35))}%`,
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-purple-400 to-fuchsia-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Deep-Dive Tabs */}
      <section className="border-b border-slate-800/60 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "atmosphere", label: "Atmosphere" },
                { id: "composition", label: "Composition" },
                { id: "missions", label: "Missions & Discoveries" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  activeTab === tab.id
                    ? "bg-sky-500/20 text-sky-300 border border-sky-500/40"
                    : "border border-slate-800 bg-slate-900/50 text-slate-300 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
            {activeTab === "atmosphere" && (
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {planet.atmosphere}
              </p>
            )}
            {activeTab === "composition" && (
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {planet.composition}
              </p>
            )}
            {activeTab === "missions" && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {planet.missionDetails.map((m) => (
                  <div
                    key={m.name}
                    className="rounded-xl border border-slate-800 bg-[#050816]/80 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-semibold text-white">{m.name}</h4>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          m.status === "Active"
                            ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                            : m.status === "Planned"
                              ? "bg-purple-500/15 text-purple-300 border border-purple-500/30"
                              : "bg-slate-800 text-slate-300 border border-slate-700"
                        }`}
                      >
                        {m.status}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {m.discovery}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. NASA Image Gallery + Lightbox */}
      <section className="border-b border-slate-800/60 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            NASA Image Gallery
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {planet.gallery.map((img, idx) => (
              <button
                key={img.url}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 text-left transition hover:border-sky-500/40"
              >
                <img
                  src={img.url}
                  alt={img.caption}
                  loading="lazy"
                  className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="p-4">
                  <span className="font-mono text-[11px] uppercase text-sky-400">
                    {img.type} · {img.mission}
                  </span>
                  <p className="mt-1 text-sm text-slate-200">{img.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Did You Know + What Scientists Are Still Exploring */}
      <section className="border-b border-slate-800/60 py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
            <h2 className="text-xl font-bold text-white">Did You Know?</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
              {planet.facts.map((fact) => (
                <li key={fact} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-purple-500/30 bg-slate-900/50 p-6">
            <h2 className="text-xl font-bold text-white">
              What Scientists Are Still Exploring
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {planet.exploringNow}
            </p>
          </div>
        </div>
      </section>

      {/* 6. 3-Question Knowledge Quiz */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Test Your {planet.name} Knowledge
          </h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {planet.quiz.map((q, qIdx) => {
              const selected = quizAnswers[qIdx];
              const answered = selected !== undefined;
              return (
                <div
                  key={q.question}
                  className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"
                >
                  <p className="text-sm font-semibold text-white">
                    {qIdx + 1}. {q.question}
                  </p>
                  <div className="mt-4 space-y-2">
                    {q.options.map((opt, oIdx) => {
                      const isCorrect = oIdx === q.correctIndex;
                      const isSelected = selected === oIdx;
                      let btnStyle =
                        "border-slate-700 bg-[#050816] text-slate-300 hover:border-sky-500/50";
                      if (answered) {
                        if (isCorrect) {
                          btnStyle =
                            "border-emerald-500/50 bg-emerald-500/15 text-emerald-200";
                        } else if (isSelected) {
                          btnStyle =
                            "border-rose-500/50 bg-rose-500/15 text-rose-200";
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                          }
                          className={`min-h-[40px] w-full rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p className="mt-3 text-xs leading-relaxed text-slate-300">
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full-Screen Lightbox */}
      {activeLightboxImage && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <div className="w-full max-w-4xl rounded-2xl border border-slate-800 bg-[#050816] p-4 sm:p-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-xs text-sky-400">
                {activeLightboxImage.type} · {activeLightboxImage.mission}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="rounded-lg border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                Close ✕
              </button>
            </div>
            <img
              src={activeLightboxImage.url}
              alt={activeLightboxImage.caption}
              className="max-h-[65vh] w-full rounded-xl object-contain bg-black"
            />
            <p className="mt-3 text-sm text-slate-200">
              {activeLightboxImage.caption}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Credit: {activeLightboxImage.credit}
            </p>
            {planet.gallery.length > 1 && (
              <div className="mt-4 flex justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + planet.gallery.length) %
                        planet.gallery.length
                    )
                  }
                  className="min-h-[40px] rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % planet.gallery.length)
                  }
                  className="min-h-[40px] rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
