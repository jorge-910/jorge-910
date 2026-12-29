import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://jcarrillo.eu",
  // Mantiene las direcciones de siempre: /about.html, /en/thrivin.html...
  build: { format: "preserve" },
});
