import { defineConfig, fontProviders } from "astro/config";

// Keeps the old .html URLs that Instagram, Linktree and LinkedIn link to.
export default defineConfig({
  output: "static",
  build: { format: "file" },
  fonts: [
    {
      name: "JetBrains Mono",
      cssVariable: "--font-jetbrains-mono",
      provider: fontProviders.google(),
      weights: [400, 500, 700],
      styles: ["normal"],
      subsets: ["latin"],
    },
  ],
});
