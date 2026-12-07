import { defineConfig, fontProviders } from "astro/config";

// Emits team.html etc.; vercel.json cleanUrls serves them at /team and redirects old .html links.
export default defineConfig({
  output: "static",
  // old links: sign-up and socials moved to the home page, events became the schedule
  redirects: { "/join": "/#join", "/socials": "/#socials", "/events": "/schedule" },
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
