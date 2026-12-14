"use client";

import { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

export default function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isIos, setIsIos] = useState(false);
  const [visible, setVisible] = useState(false);
  const [showManualHelp, setShowManualHelp] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone ===
        true;

    if (isStandalone) {
      return;
    }

    let timer: ReturnType<typeof setTimeout> | undefined;

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setVisible(false);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleAppInstalled);

    const ua = window.navigator.userAgent;
    const iosDevice =
      /iPad|iPhone|iPod/.test(ua) &&
      !(window as Window & { MSStream?: unknown }).MSStream;
    if (iosDevice) {
      setIsIos(true);
    }

    timer = setTimeout(() => setVisible(true), 4000);

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) {
      setShowManualHelp(true);
      return;
    }
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setVisible(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setVisible(false);
  };

  if (!visible) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-install-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-700/80 bg-gradient-to-b from-[#0b1126] via-[#050816] to-[#040612] p-6 text-center shadow-[0_0_60px_rgba(56,189,248,0.18)] sm:p-8">
        {/* Subtle cosmic glow */}
        <div className="pointer-events-none absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-sky-500/20 blur-3xl" />

        <div className="relative flex flex-col items-center">
          <img
            src="/icon-192.png"
            alt="BeyondOrbit app icon"
            width={80}
            height={80}
            className="h-20 w-20 rounded-2xl border border-sky-500/30 shadow-lg shadow-sky-500/20"
          />

          <h2
            id="pwa-install-title"
            className="mt-5 text-2xl font-bold tracking-tight text-white"
          >
            Explore BeyondOrbit
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            Install BeyondOrbit and explore the universe with a faster,
            immersive app-like experience.
          </p>

          {showManualHelp && !deferredPrompt && (
            <p className="mt-4 w-full rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-xs text-sky-300">
              {isIos ? (
                <>
                  Tap <strong>Share</strong> in Safari, then choose{" "}
                  <strong>Add to Home Screen</strong>.
                </>
              ) : (
                <>
                  Open your browser&apos;s address bar or menu (<strong>⋮</strong>)
                  and select <strong>Install BeyondOrbit</strong>.
                </>
              )}
            </p>
          )}

          <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleInstall}
              className="min-h-[44px] flex-1 rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:from-sky-400 hover:to-purple-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Install App
            </button>
            <button
              type="button"
              onClick={handleDismiss}
              className="min-h-[44px] flex-1 rounded-xl border border-slate-700 bg-slate-900/60 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Maybe Later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
