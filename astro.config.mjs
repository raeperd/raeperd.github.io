import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Frontmatter dates such as "Dec 7, 2021" parse as local midnight, so fix the
// zone to publish the written day whatever machine runs the build.
process.env.TZ = "UTC";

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
    processor: satteri({ mdastPlugins: [bodyImages] }),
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

// Called once per document, so every document has its own first image
function bodyImages() {
  let loading = "eager"; // The first image is the LCP element on pages that open with one
  return {
    name: "body-images",
    image(node, ctx) {
      // Content width of Container.astro: max-w-screen-sm minus px-5 on both sides
      ctx.setField(node, "data", { hProperties: { loading, sizes: "(min-width: 640px) 600px, calc(100vw - 40px)" } });
      loading = "lazy";
    },
  };
}
