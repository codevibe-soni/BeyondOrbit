import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "frontend",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-12",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
      NEXT_PUBLIC_API_URL: bindings.text("https://beyondorbit.onrender.com"),
    },
  }),
});
