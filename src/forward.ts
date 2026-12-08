/*
 * Georilla moved to https://geogames-tau.vercel.app/georilla/ (the geogames repo).
 * This page is all that's left at mbartonftp.github.io/georilla/: it sends players to the same game at the new
 * address. Browsers keep saved data per site, so it packs Georilla's saved progress (keys starting "gr-") into
 * the link as #carry=<base64url JSON>, and the new site copies it in (games/georilla/src/carry-over.ts there).
 */
export const NEW_BASE = "https://geogames-tau.vercel.app/georilla/";
export const OLD_BASE = "/georilla/";
export const KEY_PREFIX = "gr-";
const GAMES = ["usa", "capitals"] as const;

export type Saved = Record<string, string>;

export function encodeCarry(saved: Saved): string {
  const bytes = new TextEncoder().encode(JSON.stringify(saved));
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** Which game page to open: /usa/ and /capitals/ (or the old #usa, #capitals links) keep their game; anything else is World. */
export function gamePath(pathname: string, hash: string): string {
  const rest = pathname.startsWith(OLD_BASE) ? pathname.slice(OLD_BASE.length) : "";
  const fromPath = GAMES.find(g => rest === g || rest.startsWith(g + "/"));
  const fromHash = GAMES.find(g => hash === "#" + g);
  const game = fromPath ?? fromHash;
  return game ? game + "/" : "";
}

export function forwardUrl(pathname: string, hash: string, saved: Saved): string {
  const url = NEW_BASE + gamePath(pathname, hash);
  return Object.keys(saved).length ? `${url}#carry=${encodeCarry(saved)}` : url;
}

export function savedKeys(storage: Pick<Storage, "length" | "key" | "getItem">): Saved {
  const out: Saved = {};
  for (let i = 0; i < storage.length; i++) {
    const k = storage.key(i);
    if (k === null || !k.startsWith(KEY_PREFIX)) continue;
    const v = storage.getItem(k);
    if (v !== null) out[k] = v;
  }
  return out;
}

export function forward(): void {
  let saved: Saved = {};
  try { saved = savedKeys(localStorage); } catch { /* storage unavailable: forward without progress */ }
  const to = forwardUrl(location.pathname, location.hash, saved);
  const link = document.getElementById("to");
  if (link instanceof HTMLAnchorElement) link.href = to;
  location.replace(to);
}
