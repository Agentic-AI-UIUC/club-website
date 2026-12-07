import { defineConfig, fontProviders } from "astro/config";

// Emits team.html etc.; vercel.json cleanUrls serves them at /team and redirects old .html links.
export default defineConfig({
  output: "static",
  // old links: socials moved to the footer, events became the schedule, sign-up lives on the home page
  redirects: { "/socials": "/#socials", "/events": "/schedule", "/join": "/#join" },
  build: { format: "file" },
  fonts: [
    {
      name: "Big Shoulders",
      cssVariable: "--font-shoulders",
      provider: fontProviders.google(),
      weights: [800],
      styles: ["normal"],
      subsets: ["latin"],
    },
    {
      name: "Geist",
      cssVariable: "--font-geist",
      provider: fontProviders.google(),
      weights: [400, 500, 600, 700],
      styles: ["normal"],
      subsets: ["latin"],
    },
    {
      name: "Geist Mono",
      cssVariable: "--font-geist-mono",
      provider: fontProviders.google(),
      weights: [400, 500],
      styles: ["normal"],
      subsets: ["latin"],
    },
  ],
});
