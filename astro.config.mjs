import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://raeperd.github.io",
  // Removed posts whose content continues in another post
  redirects: {
    "/blog/do-not-use-transactional-in-tests/":
      "/blog/stop-using-transactional-in-spring-boot-tests/",
    "/blog/how-to-clean-up-database-tables-after-each-integration-test/":
      "/blog/stop-using-transactional-in-spring-boot-tests/",
  },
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
