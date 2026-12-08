import { describe, expect, it } from "vitest";
import { CF_WEB_ANALYTICS_TOKEN, LIVE_HOST, beaconConfig, shouldCount } from "../src/analytics";

describe("analytics", () => {
  it("only counts the live site, and only with a token", () => {
    expect(shouldCount("abc123", LIVE_HOST)).toBe(true);
    expect(shouldCount("", LIVE_HOST)).toBe(false);
    expect(shouldCount("  ", LIVE_HOST)).toBe(false);
    expect(shouldCount("abc123", "localhost")).toBe(false);
    expect(shouldCount("abc123", "127.0.0.1")).toBe(false);
  });
  it("builds Cloudflare's beacon config with SPA tracking on", () => {
    expect(JSON.parse(beaconConfig(" abc123 "))).toEqual({ token: "abc123", spa: true });
  });
  it("has a token that looks like a Cloudflare site token, if one is set", () => {
    expect(CF_WEB_ANALYTICS_TOKEN === "" || /^[0-9a-f]{32}$/.test(CF_WEB_ANALYTICS_TOKEN)).toBe(true);
  });
});

describe("game pages", async () => {
  const { MODES, MODE, modeFromPath, pathFor } = await import("../src/modes");
  const { GAME_PAGES } = await import("../vite.config");
  const base = "/georilla/";
  it("gives every game its own path, and the build writes a page for each", () => {
    expect(MODES.map(m => pathFor(m, base))).toEqual(["/georilla/", "/georilla/usa/", "/georilla/capitals/"]);
    expect([...GAME_PAGES].sort()).toEqual(MODES.filter(m => m.id !== "world").map(m => m.id).sort());
  });
  it("reads the game back from a path", () => {
    for (const m of MODES.slice(1)) {
      expect(modeFromPath(pathFor(m, base), base)).toBe(m);
      expect(modeFromPath(pathFor(m, base) + "index.html", base)).toBe(m);
      expect(modeFromPath(pathFor(m, base).slice(0, -1), base)).toBe(m);
    }
    expect(modeFromPath("/georilla/", base)).toBeUndefined();
    expect(modeFromPath("/georilla/index.html", base)).toBeUndefined();
    expect(modeFromPath("/georilla/nope/", base)).toBeUndefined();
    expect(MODE.get("usa")).toBeDefined();
  });
});
