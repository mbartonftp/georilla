/*
 * Visitor counting with Cloudflare Web Analytics: no cookies, no personal data, free.
 * The beacon only loads on the live site, and only once a site token is filled in below
 * (Cloudflare dashboard > Analytics & Logs > Web Analytics > site for mbartonftp.github.io).
 * It counts page views and visits per path; it can't count custom events such as "finished a game".
 */
export const CF_WEB_ANALYTICS_TOKEN = "";

export const LIVE_HOST = "mbartonftp.github.io";
export const BEACON_SRC = "https://static.cloudflareinsights.com/beacon.min.js";

/** Count only real visits to the live site, never local development or previews. */
export const shouldCount = (token: string, host: string): boolean => token.trim() !== "" && host === LIVE_HOST;

/** The data-cf-beacon config. spa: true makes Cloudflare count history.pushState navigations as page views. */
export const beaconConfig = (token: string): string => JSON.stringify({ token: token.trim(), spa: true });

export function startAnalytics(token: string = CF_WEB_ANALYTICS_TOKEN): void {
  if (!shouldCount(token, location.hostname)) return;
  const s = document.createElement("script");
  s.defer = true;
  s.src = BEACON_SRC;
  s.setAttribute("data-cf-beacon", beaconConfig(token));
  document.head.appendChild(s);
}
