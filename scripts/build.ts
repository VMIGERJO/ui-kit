import { execFileSync } from "node:child_process";
import { copyFileSync, readFileSync, rmSync, writeFileSync } from "node:fs";

/** Later files win over earlier ones. */
const styles = [
  "tokens",
  "base",
  "forms",
  "frame",
  "blocks",
  "drawing",
  "timeline",
  "parts",
  "projects",
];

rmSync("dist", { recursive: true, force: true });
execFileSync("node_modules/.bin/tsc", ["-p", "tsconfig.build.json"], { stdio: "inherit" });
const read = (name: string): string => readFileSync(`src/css/${name}.css`, "utf8");
writeFileSync("dist/style.css", styles.map(read).join("\n"));
for (const file of ["theme.js", "icon.svg"]) copyFileSync(`src/static/${file}`, `dist/${file}`);
/** These have short class names, so only the sites that need them take them in. */
for (const name of ["tokens", "demo", "app"]) {
  copyFileSync(`src/css/${name}.css`, `dist/${name}.css`);
}
