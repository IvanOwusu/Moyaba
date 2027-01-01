import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Update `site` when the public domain is known. It is used for canonical URLs,
// Open Graph tags, and the sitemap.
export default defineConfig({
  site: "https://moyaba.example",
  output: "static",
  integrations: [sitemap()],
  trailingSlash: "never",
});
