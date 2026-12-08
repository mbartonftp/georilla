import { copyFileSync, mkdirSync } from "node:fs";
import { defineConfig } from "vitest/config";

// mbartonftp.github.io/georilla/ is now only a forwarding page to https://geogames-tau.vercel.app/georilla/.
// The same page is written to usa/, capitals/ and 404.html so every old link forwards.
export default defineConfig({
  base: "/georilla/",
  build: { target: "es2020" },
  plugins: [{
    name: "forward-everywhere",
    apply: "build",
    closeBundle() {
      for (const page of ["usa", "capitals"]) {
        mkdirSync(`dist/${page}`, { recursive: true });
        copyFileSync("dist/index.html", `dist/${page}/index.html`);
      }
      copyFileSync("dist/index.html", "dist/404.html");
    }
  }],
  test: { environment: "node" }
});
