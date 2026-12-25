import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Frontmatter dates such as "Dec 7, 2021" parse as local midnight, so fix the
// zone to publish the written day whatever machine runs the build.
process.env.TZ = "UTC";

export default defineConfig({
  site: "https://raeperd.github.io",
  integrations: [mdx(), sitemap()],
  prefetch: true,
  markdown: {
    shikiConfig: {
      themes: { light: "github-light-default", dark: "github-dark-default" },
    },
  },
  image: { layout: "constrained" },
  build: {
    inlineStylesheets: "always",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
