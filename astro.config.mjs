import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";

export default defineConfig({
  site: "https://moyaba.vercel.app",
  output: "static",
  adapter: vercel(),
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/contact"),
    }),
  ],
  trailingSlash: "never",
  redirects: {
    "/contact": "/about#founder",
    "/programmes/ai-anticipation": "/programmes/education",
    "/programmes/mixed-reality-learning": "/programmes/education",
    "/programmes/green-economy-livelihoods": "/programmes/agriculture",
  },
});
