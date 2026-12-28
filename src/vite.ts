import { readFileSync } from "node:fs";
import type { Plugin } from "vite";

const files = { "theme.js": "text/javascript", "icon.svg": "image/svg+xml" };

const read = (name: string): string => readFileSync(new URL(name, import.meta.url), "utf8");

/** Serves theme.js and icon.svg from the root of a site, so no project keeps its own copy. */
export function uiKit(): Plugin {
  return {
    name: "ui-kit",
    configureServer(server) {
      for (const [name, type] of Object.entries(files)) {
        server.middlewares.use(`/${name}`, (_request, response) => {
          response.setHeader("content-type", type);
          response.end(read(name));
        });
      }
    },
    generateBundle() {
      for (const fileName of Object.keys(files)) {
        this.emitFile({ type: "asset", fileName, source: read(fileName) });
      }
    },
  };
}
