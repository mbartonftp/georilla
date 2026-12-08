import { describe, expect, it } from "vitest";
import { forwardUrl, gamePath, savedKeys } from "../src/forward";

const memory = (o: Record<string, string>) => {
  const keys = Object.keys(o);
  return { length: keys.length, key: (i: number) => keys[i] ?? null, getItem: (k: string) => o[k] ?? null };
};
const unpack = (url: string) => {
  const b64 = url.split("#carry=")[1].replace(/-/g, "+").replace(/_/g, "/");
  return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(b64), c => c.charCodeAt(0))));
};

describe("forwarding to the new address", () => {
  it("keeps the game the player was on", () => {
    expect(gamePath("/georilla/", "")).toBe("");
    expect(gamePath("/georilla/usa/", "")).toBe("usa/");
    expect(gamePath("/georilla/capitals", "")).toBe("capitals/");
    expect(gamePath("/georilla/", "#usa")).toBe("usa/");
    expect(gamePath("/georilla/whatever", "")).toBe("");
  });
  it("goes to the plain page when there's nothing saved", () => {
    expect(forwardUrl("/georilla/usa/", "", {})).toBe("https://geogames-tau.vercel.app/georilla/usa/");
  });
  it("carries only Georilla's saved keys, intact", () => {
    const saved = savedKeys(memory({ "gr-stats": '{"played":3}', "gr-day-20261207": '{"note":"São Tomé"}', "plateau:v1:stats": "{}" }));
    expect(Object.keys(saved).sort()).toEqual(["gr-day-20261207", "gr-stats"]);
    expect(unpack(forwardUrl("/georilla/", "", saved))).toEqual(saved);
  });
});
