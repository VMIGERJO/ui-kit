import { defineConfig } from "vite";
import { uiKit } from "../dist/vite.js";

export default defineConfig({
  root: import.meta.dirname,
  plugins: [uiKit()],
  build: { outDir: "../example-dist", emptyOutDir: true },
});
