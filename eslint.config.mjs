import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import astro from "eslint-plugin-astro";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores([".astro/", ".vscode/", "dist/", "public/"]),
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  {
    languageOptions: {
      globals: { ...globals.node, ...globals.browser },
    },
    rules: {
      semi: ["error", "always"],
      quotes: ["error", "double", { allowTemplateLiterals: true }],
      "@typescript-eslint/triple-slash-reference": "off",
    },
  },
  {
    // Vendor snippet, kept as PostHog ships it.
    files: ["src/components/PostHog.astro/*"],
    rules: {
      "@typescript-eslint/no-unused-expressions": "off",
      "no-var": "off",
      "prefer-rest-params": "off",
    },
  },
  {
    // toggleTheme reads getComputedStyle(css).opacity to force a style flush.
    files: ["src/components/Head.astro/*"],
    rules: {
      "@typescript-eslint/no-unused-expressions": "off",
    },
  },
);
