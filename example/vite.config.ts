import { defineConfig } from "vite";
import { uiKit } from "../dist/vite.js";

export default defineConfig({
  root: import.meta.dirname,
  plugins: [uiKit()],
  // These browsers know light-dark(). A rewrite for older ones ignores color-scheme on a sample.
  build: {
    cssTarget: ["chrome123", "firefox120", "safari17.5"],
    outDir: "../example-dist",
    emptyOutDir: true,
  },
});
