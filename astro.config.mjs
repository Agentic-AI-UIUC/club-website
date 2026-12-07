import { defineConfig, fontProviders } from "astro/config";

// Keeps the old .html URLs that Instagram, Linktree and LinkedIn link to.
export default defineConfig({
  output: "static",
  build: { format: "file" },
  fonts: [
    {
      name: "Figtree",
      cssVariable: "--font-figtree",
      provider: fontProviders.google(),
      weights: [400, 500],
      styles: ["normal"],
      subsets: ["latin"],
    },
  ],
});
