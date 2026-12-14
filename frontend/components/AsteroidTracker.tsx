"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

interface AsteroidItem {
  id: string;
  name: string;
  nasaJplUrl: string | null;
  absoluteMagnitudeH: number | null;
  isPotentiallyHazardous: boolean;
  isSentryObject: boolean;
  estimatedDiameterKm: { min: number; max: number };
  estimatedDiameterM: { min: number; max: number };
  closeApproachDate: string | null;
  closeApproachDateFull: string | null;
  relativeVelocityKmh: number;
  missDistanceKm: number;
  missDistanceLunar: number;
  orbitingBody: string;
}

interface AsteroidDetail extends AsteroidItem {
  designation?: string;
  orbitalData?: {
    orbitDeterminationDate: string | null;
    firstObservationDate: string | null;
    lastObservationDate: string | null;
    orbitalPeriodDays: string | null;
    eccentricity: string | null;
    inclinationDeg: string | null;
    perihelionDistanceAu: string | null;
    aphelionDistanceAu: string | null;
    minimumOrbitIntersectionAu: string | null;
  };
  closeApproachHistory?: Array<{
    date: string;
    velocityKmh: number;
    missDistanceKm: number;
    missDistanceLunar: number;
    orbitingBody: string;
  }>;
}

type SortKey = "date" | "distance" | "diameter" | "velocity";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://beyondorbit.onrender.com";

function getTodayDateString(): string {
  return new Date().toISOString().split("T")[0];
}

export default function AsteroidTracker() {
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortKey>("date");

  const [asteroids, setAsteroids] = useState<AsteroidItem[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detail, setDetail] = useState<AsteroidDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState<boolean>(false);
  const [detailError, setDetailError] = useState<string | null>(null);

  const loadAsteroids = useCallback(async (start: string, end: string) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (start) params.set("start_date", start);
      if (end) params.set("end_date", end);

      const res = await fetch(
        `${API_BASE_URL}/api/space/asteroids?${params.toString()}`
      );
      const payload = await res.json();

      if (!res.ok || !payload?.success) {
        throw new Error(
          payload?.message || "Unable to load NASA Near-Earth Asteroids."
        );
      }

      setAsteroids(payload.asteroids || []);
      setLastUpdated(payload.lastUpdated || null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to connect to BeyondOrbit backend."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const today = getTodayDateString();
    setStartDate(today);
    setEndDate(today);
    loadAsteroids(today, today);
  }, [loadAsteroids]);

  const handleFilterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loadAsteroids(startDate, endDate);
  };

  const openDetail = async (id: string) => {
    setSelectedId(id);
    setDetail(null);
    setDetailLoading(true);
    setDetailError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/api/space/asteroids/${id}`);
      const payload = await res.json();
      if (!res.ok || !payload?.success || !payload?.data) {
        throw new Error(payload?.message || "Unable to load asteroid details.");
      }
      setDetail(payload.data);
    } catch (err) {
      setDetailError(
        err instanceof Error ? err.message : "Failed to load asteroid details."
      );
    } finally {
      setDetailLoading(false);
    }
  };

  const filteredAndSorted = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = q
      ? asteroids.filter(
          (a) =>
            a.name.toLowerCase().includes(q) || a.id.toLowerCase().includes(q)
        )
      : asteroids;

    return [...filtered].sort((a, b) => {
      if (sortBy === "distance") return a.missDistanceKm - b.missDistanceKm;
      if (sortBy === "diameter")
        return b.estimatedDiameterM.max - a.estimatedDiameterM.max;
      if (sortBy === "velocity")
        return b.relativeVelocityKmh - a.relativeVelocityKmh;
      return (a.closeApproachDate || "").localeCompare(
        b.closeApproachDate || ""
      );
    });
  }, [asteroids, searchQuery, sortBy]);

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Live Data Banner + Scientific Disclaimer */}
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 font-mono text-xs font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Live NASA NeoWs Data
              </span>
              {lastUpdated && (
                <span className="font-mono text-xs text-slate-400">
                  Last updated: {new Date(lastUpdated).toLocaleString()}
                </span>
              )}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              <strong className="text-amber-300">Scientific Note:</strong>{" "}
              NASA&apos;s &ldquo;Potentially Hazardous&rdquo; classification
              is based on orbit proximity and size. It{" "}
              <strong>does not</strong> mean an Earth impact is predicted.
            </p>
          </div>
        </div>

        {/* Filters & Search */}
        <form
          onSubmit={handleFilterSubmit}
          className="mb-8 grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end"
        >
          <div>
            <label
              htmlFor="start-date"
              className="block text-xs font-medium text-slate-300"
            >
              Start Date
            </label>
            <input
              id="start-date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#050816] px-3 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="end-date"
              className="block text-xs font-medium text-slate-300"
            >
              End Date (max 7 days)
            </label>
            <input
              id="end-date"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#050816] px-3 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="asteroid-search"
              className="block text-xs font-medium text-slate-300"
            >
              Search Name / ID
            </label>
            <input
              id="asteroid-search"
              type="text"
              placeholder="e.g. Apophis or 2024"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#050816] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="asteroid-sort"
              className="block text-xs font-medium text-slate-300"
            >
              Sort By
            </label>
            <select
              id="asteroid-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#050816] px-3 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
            >
              <option value="date">Closest Approach Date</option>
              <option value="distance">Miss Distance (Closest First)</option>
              <option value="diameter">Diameter (Largest First)</option>
              <option value="velocity">Velocity (Fastest First)</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="min-h-[42px] rounded-lg bg-gradient-to-r from-sky-500 to-purple-600 px-4 py-2 text-sm font-semibold text-white transition hover:from-sky-400 hover:to-purple-500 disabled:opacity-50"
          >
            {loading ? "Loading..." : "Apply Range"}
          </button>
        </form>

        {/* Loading State */}
        {loading && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-48 animate-pulse rounded-2xl border border-slate-800 bg-slate-900/50"
              />
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div
            role="alert"
            className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-rose-500/30 bg-rose-950/20 p-6 sm:flex-row sm:items-center"
          >
            <div>
              <h3 className="text-base font-semibold text-rose-300">
                Could not load Near-Earth Asteroids
              </h3>
              <p className="mt-1 text-sm text-slate-300">{error}</p>
            </div>
            <button
              type="button"
              onClick={() => loadAsteroids(startDate, endDate)}
              className="rounded-lg bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-200 hover:bg-rose-500/30"
            >
              Retry
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredAndSorted.length === 0 && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-10 text-center">
            <p className="text-base font-medium text-white">
              No asteroids matched your current filter.
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Try clearing the search box or selecting a different date range.
            </p>
          </div>
        )}

        {/* Asteroid Cards */}
        {!loading && !error && filteredAndSorted.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredAndSorted.map((asteroid) => (
              <article
                key={asteroid.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition hover:border-sky-500/40"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="break-words text-lg font-semibold text-white">
                      {asteroid.name}
                    </h3>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        asteroid.isPotentiallyHazardous
                          ? "border border-amber-500/40 bg-amber-500/15 text-amber-300"
                          : "border border-slate-700 bg-slate-800 text-slate-300"
                      }`}
                    >
                      {asteroid.isPotentiallyHazardous
                        ? "Potentially Hazardous"
                        : "Non-Hazardous"}
                    </span>
                  </div>

                  <dl className="mt-4 space-y-2 text-xs text-slate-300 sm:text-sm">
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-400">Approach Date</dt>
                      <dd className="font-mono text-white">
                        {asteroid.closeApproachDate || "N/A"}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-400">Est. Diameter</dt>
                      <dd className="font-mono text-white">
                        {Math.round(asteroid.estimatedDiameterM.min)}–
                        {Math.round(asteroid.estimatedDiameterM.max)} m
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-400">Velocity</dt>
                      <dd className="font-mono text-white">
                        {Math.round(asteroid.relativeVelocityKmh).toLocaleString()}{" "}
                        km/h
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-400">Miss Distance</dt>
                      <dd className="font-mono text-white">
                        {Math.round(asteroid.missDistanceKm).toLocaleString()} km
                      </dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={() => openDetail(asteroid.id)}
                  className="mt-5 min-h-[40px] w-full rounded-lg border border-sky-500/30 bg-sky-500/10 px-4 py-2 text-xs font-semibold text-sky-300 transition hover:bg-sky-500/20"
                >
                  Inspect Orbital Details →
                </button>
              </article>
            ))}
          </div>
        )}

        {/* Detail Modal */}
        {selectedId && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Asteroid orbital details"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-[#070b1d] p-6 shadow-2xl">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-bold text-white">
                  {detail?.name || `Asteroid ${selectedId}`}
                </h3>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="rounded-lg border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                  Close ✕
                </button>
              </div>

              {detailLoading && (
                <p className="mt-6 text-sm text-slate-400">
                  Loading orbital data from NASA NeoWs...
                </p>
              )}

              {detailError && (
                <p role="alert" className="mt-6 text-sm text-rose-300">
                  {detailError}
                </p>
              )}

              {!detailLoading && !detailError && detail && (
                <div className="mt-5 space-y-5 text-sm text-slate-300">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                      <p className="text-[11px] uppercase text-slate-400">
                        Absolute Magnitude (H)
                      </p>
                      <p className="mt-1 font-mono font-semibold text-white">
                        {detail.absoluteMagnitudeH ?? "N/A"}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                      <p className="text-[11px] uppercase text-slate-400">
                        Orbital Period
                      </p>
                      <p className="mt-1 font-mono font-semibold text-white">
                        {detail.orbitalData?.orbitalPeriodDays
                          ? `${Number(detail.orbitalData.orbitalPeriodDays).toFixed(1)} d`
                          : "N/A"}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                      <p className="text-[11px] uppercase text-slate-400">
                        Eccentricity
                      </p>
                      <p className="mt-1 font-mono font-semibold text-white">
                        {detail.orbitalData?.eccentricity
                          ? Number(detail.orbitalData.eccentricity).toFixed(4)
                          : "N/A"}
                      </p>
                    </div>
                  </div>

                  {detail.nasaJplUrl && (
                    <a
                      href={detail.nasaJplUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-semibold text-sky-400 hover:text-sky-300"
                    >
                      View Official NASA JPL Small-Body Record →
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
