import { defineConfig } from "vite-plus";

export default defineConfig({
  base: "/calcium-editor/",
  staged: {
    "*": "vp check --fix",
  },
  lint: {
    ignorePatterns: ["public/caede.js"],
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
      "vite-plus/vitest-matcher-types": "error",
    },
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    options: { typeAware: true, typeCheck: true },
  },
  fmt: {},
});
