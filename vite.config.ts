import { copyFileSync, mkdirSync } from "node:fs";
import { defineConfig } from "vitest/config";

/** Games with their own page (see pathFor in src/modes.ts). Each gets a copy of index.html, so
 *  /georilla/usa/ and /georilla/capitals/ load directly and show up separately in visitor counts. */
export const GAME_PAGES = ["usa", "capitals"] as const;

// The site is served from https://mbartonftp.github.io/georilla/
export default defineConfig({
  base: "/georilla/",
  build: { target: "es2020" },
  plugins: [{
    name: "game-pages",
    apply: "build",
    closeBundle() {
      for (const page of GAME_PAGES) {
        mkdirSync(`dist/${page}`, { recursive: true });
        copyFileSync("dist/index.html", `dist/${page}/index.html`);
      }
    }
  }],
  test: { environment: "node" }
});
