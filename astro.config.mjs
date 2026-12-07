import { defineConfig } from "astro/config";

// build.format "file" keeps the old URLs (/events.html, /join.html) that
// Instagram, Linktree and LinkedIn already link to.
export default defineConfig({
  output: "static",
  build: { format: "file" },
});
