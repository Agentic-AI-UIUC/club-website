import { defineConfig } from "astro/config";

// Keeps the old .html URLs that Instagram, Linktree and LinkedIn link to.
export default defineConfig({
  output: "static",
  build: { format: "file" },
});
