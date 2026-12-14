"use client";

import { useCallback, useEffect, useState } from "react";

interface ApodData {
  date: string;
  title: string;
  explanation: string;
  mediaType: "image" | "video" | string;
  url: string;
  pageUrl?: string | null;
  videoUrl?: string | null;
  embedUrl?: string | null;
  hdUrl?: string | null;
  copyright?: string | null;
}

interface TranslatedApod {
  title: string;
  explanation: string;
}

const MIN_APOD_DATE = "1995-06-16";
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://beyondorbit.onrender.com";

function getTodayDateString(): string {
  return new Date().toISOString().split("T")[0];
}

function shiftDate(dateStr: string, days: number): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day + days));
  return utc.toISOString().split("T")[0];
}

function getYouTubeEmbedUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = parsed.pathname.slice(1).split("/")[0];
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }

    if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsed.pathname.startsWith("/embed/")) {
        return rawUrl;
      }
      const id = parsed.searchParams.get("v");
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
  } catch {
    return null;
  }
  return null;
}

function isDirectVideoUrl(rawUrl: string): boolean {
  try {
    const pathname = new URL(rawUrl).pathname.toLowerCase();
    return /\.(mp4|webm|ogg|mov)$/.test(pathname);
  } catch {
    return false;
  }
}

export default function ApodSection() {
  const [todayDate, setTodayDate] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [apod, setApod] = useState<ApodData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [translated, setTranslated] = useState<TranslatedApod | null>(null);
  const [showTranslation, setShowTranslation] = useState<boolean>(false);
  const [translating, setTranslating] = useState<boolean>(false);
  const [translationError, setTranslationError] = useState<string | null>(null);

  const loadApod = useCallback(async (date?: string) => {
    setLoading(true);
    setError(null);
    setTranslated(null);
    setShowTranslation(false);
    setTranslationError(null);

    try {
      const endpoint = date
        ? `${API_BASE_URL}/api/space/apod?date=${encodeURIComponent(date)}`
        : `${API_BASE_URL}/api/space/apod`;

      const res = await fetch(endpoint);
      const payload = await res.json();

      if (!res.ok || !payload?.success || !payload?.data) {
        throw new Error(
          payload?.message || "Unable to load Astronomy Picture of the Day."
        );
      }

      setApod(payload.data);
      setSelectedDate(payload.data.date);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Failed to connect to BeyondOrbit backend.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setTodayDate(getTodayDateString());
    loadApod();
  }, [loadApod]);

  const currentDate = apod?.date || selectedDate || todayDate;
  const canGoPrev = Boolean(currentDate && currentDate > MIN_APOD_DATE);
  const canGoNext = Boolean(
    currentDate && todayDate && currentDate < todayDate
  );

  const handlePreviousDay = () => {
    if (!canGoPrev || loading) return;
    loadApod(shiftDate(currentDate, -1));
  };

  const handleNextDay = () => {
    if (!canGoNext || loading) return;
    loadApod(shiftDate(currentDate, 1));
  };

  const handleToggleTranslation = async () => {
    if (!apod || translating) return;

    if (showTranslation) {
      setShowTranslation(false);
      return;
    }

    if (translated) {
      setShowTranslation(true);
      return;
    }

    setTranslating(true);
    setTranslationError(null);

    try {
      const res = await fetch(`${API_BASE_URL}/api/space/apod/translate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: apod.title,
          explanation: apod.explanation,
          date: apod.date,
        }),
      });
      const payload = await res.json();

      if (!res.ok || !payload?.success || !payload?.data) {
        throw new Error(
          payload?.message || "Unable to translate APOD content."
        );
      }

      setTranslated(payload.data);
      setShowTranslation(true);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Translation service is currently unavailable.";
      setTranslationError(message);
    } finally {
      setTranslating(false);
    }
  };

  const displayedTitle =
    showTranslation && translated ? translated.title : apod?.title;
  const displayedExplanation =
    showTranslation && translated ? translated.explanation : apod?.explanation;

  return (
    <section
      id="discoveries"
      aria-labelledby="apod-heading"
      className="border-b border-slate-800/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Date Navigation */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-sky-400">
              Live NASA Data
            </p>
            <h2
              id="apod-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Astronomy Picture of the Day
            </h2>
            <p className="mt-2 text-base text-slate-300">
              Daily cosmic imagery and scientific context streamed through the
              BeyondOrbit backend.
            </p>
          </div>

          <div className="flex w-full items-center gap-3 sm:w-auto">
            <button
              type="button"
              onClick={handlePreviousDay}
              disabled={!canGoPrev || loading}
              className="flex-1 rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:flex-none sm:px-4"
            >
              ← Previous Day
            </button>
            <button
              type="button"
              onClick={handleNextDay}
              disabled={!canGoNext || loading}
              className="flex-1 rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:flex-none sm:px-4"
            >
              Next Day →
            </button>
          </div>
        </div>

        {/* Content Card */}
        <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900/50 p-4 sm:mt-10 sm:p-6 lg:p-8">
          {loading && (
            <div
              role="status"
              aria-live="polite"
              className="grid gap-8 lg:grid-cols-12"
            >
              <div className="h-72 animate-pulse rounded-2xl bg-slate-800/80 sm:h-96 lg:col-span-7" />
              <div className="flex flex-col justify-center space-y-4 lg:col-span-5">
                <div className="h-4 w-28 animate-pulse rounded bg-slate-800" />
                <div className="h-8 w-3/4 animate-pulse rounded bg-slate-800" />
                <div className="h-24 w-full animate-pulse rounded bg-slate-800/70" />
              </div>
              <span className="sr-only">Loading NASA Astronomy Picture of the Day...</span>
            </div>
          )}

          {!loading && error && (
            <div
              role="alert"
              className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-rose-500/30 bg-rose-950/20 p-6 sm:flex-row sm:items-center"
            >
              <div>
                <h3 className="text-base font-semibold text-rose-300">
                  Could not load NASA APOD
                </h3>
                <p className="mt-1 text-sm text-slate-300">{error}</p>
              </div>
              <button
                type="button"
                onClick={() => loadApod(selectedDate || undefined)}
                className="shrink-0 rounded-lg bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-200 transition hover:bg-rose-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
              >
                Retry
              </button>
            </div>
          )}

          {!loading && !error && apod && (
            <div className="grid items-center gap-8 lg:grid-cols-12">
              {/* Media Viewer */}
              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#050816] lg:col-span-7">
                {apod.mediaType === "video" ? (
                  (() => {
                    const directVideo =
                      apod.videoUrl ||
                      (isDirectVideoUrl(apod.url) ? apod.url : null);
                    if (directVideo) {
                      return (
                        <div className="aspect-video w-full bg-black">
                          <video
                            src={directVideo}
                            poster={apod.hdUrl || undefined}
                            controls
                            playsInline
                            className="h-full w-full object-contain"
                          >
                            Your browser does not support HTML5 video playback.
                          </video>
                        </div>
                      );
                    }

                    const embedUrl =
                      apod.embedUrl || getYouTubeEmbedUrl(apod.url);
                    if (embedUrl) {
                      return (
                        <div className="aspect-video w-full">
                          <iframe
                            src={embedUrl}
                            title={apod.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="h-full w-full border-0"
                          />
                        </div>
                      );
                    }

                    return (
                      <div className="flex min-h-[18rem] flex-col items-start justify-center gap-4 bg-gradient-to-br from-slate-900 via-[#050816] to-slate-950 p-6 sm:min-h-[22rem] sm:p-8">
                        <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-sky-300">
                          External NASA Video
                        </span>
                        <h4 className="text-xl font-semibold text-white">
                          {apod.title}
                        </h4>
                        <p className="line-clamp-3 text-sm leading-relaxed text-slate-300">
                          {apod.explanation}
                        </p>
                        <a
                          href={apod.pageUrl || apod.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-sky-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-sky-400 hover:to-purple-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                        >
                          Watch on NASA →
                        </a>
                      </div>
                    );
                  })()
                ) : (
                  <img
                    src={apod.url}
                    alt={apod.title}
                    className="max-h-[28rem] w-full object-cover"
                  />
                )}
              </div>

              {/* Metadata & Explanation */}
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-sky-400">
                  <span>{apod.date}</span>
                  {apod.copyright && (
                    <span className="text-slate-400">
                      © {apod.copyright}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 break-words text-xl font-bold text-white sm:text-2xl">
                  {displayedTitle}
                </h3>

                <p className="mt-4 max-h-64 overflow-y-auto pr-2 text-sm leading-relaxed text-slate-300">
                  {displayedExplanation}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleToggleTranslation}
                    disabled={translating}
                    className="min-h-[44px] rounded-lg border border-sky-500/40 bg-sky-500/10 px-4 py-2.5 text-xs font-semibold text-sky-300 transition hover:border-sky-400 hover:bg-sky-500/20 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    {translating
                      ? "Translating..."
                      : showTranslation
                        ? "Show Original English"
                        : "See Translation"}
                  </button>

                  {apod.hdUrl && apod.mediaType === "image" && (
                    <a
                      href={apod.hdUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-semibold text-sky-400 transition hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      View Full Resolution →
                    </a>
                  )}
                </div>

                {translationError && (
                  <p role="alert" className="mt-3 text-xs text-rose-300">
                    {translationError}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
