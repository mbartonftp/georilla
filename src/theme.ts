/* Colours the canvases need. The page's own colours live in style.css; the maps are drawn on canvas, so their
   palette is here, in a light and a dark version that follow the device setting. */

/** Rarity tiers, Common to Silverback. Colour on the page means rarity and nothing else. */
export const TIER_COLORS = ["#8d97a8", "#3d8bfd", "#17b890", "#9b6bff", "#ffb81c"] as const;
export const WRONG = "#f04438";

export interface MapTheme {
  /** ocean, lit side to shaded side */
  ocean: [string, string];
  land: string;
  /** land that isn't part of the game (the US map's neighbours) */
  muted: string;
  border: string;
  grat: string;
  /** the rim of the globe */
  rim: string;
  /** outline round dots and pins, so they read on any fill */
  halo: string;
  /** the pin on your own answer */
  pin: string;
  /** an area that holds dotted answers (cities, parks), lit softly so the dots stand out */
  hint: string;
  /** edge shading that gives the globe some depth */
  shade: string;
}

const LIGHT: MapTheme = {
  ocean: ["#d3e4f6", "#bcd3ec"], land: "#ffffff", muted: "#e6edf5", border: "#b9c6d6", grat: "rgba(255,255,255,.35)",
  rim: "rgba(16,24,40,.10)", halo: "#ffffff", pin: "#101828", hint: "#dbe3ee", shade: "rgba(40,70,110,.16)"
};
const DARK: MapTheme = {
  ocean: ["#1d3a5c", "#132a45"], land: "#42566f", muted: "#2b3c52", border: "#1a2a40", grat: "rgba(255,255,255,.06)",
  rim: "rgba(255,255,255,.14)", halo: "#0c1420", pin: "#ffffff", hint: "#5a6f8a", shade: "rgba(0,6,16,.4)"
};

const dark = typeof matchMedia === "function" ? matchMedia("(prefers-color-scheme: dark)") : null;
export const mapTheme = (): MapTheme => (dark?.matches ? DARK : LIGHT);
