import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://verticalimmersive.life",
  trailingSlash: "never",
  build: { format: "file" },
  prefetch: { prefetchAll: true },
});
