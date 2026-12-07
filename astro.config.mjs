import { defineConfig, fontProviders } from "astro/config";

// Emits team.html etc.; vercel.json cleanUrls serves them at /team and redirects old .html links.
export default defineConfig({
  output: "static",
  // old links: socials moved to the footer, events became the schedule
  redirects: { "/socials": "/#socials", "/events": "/schedule" },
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
