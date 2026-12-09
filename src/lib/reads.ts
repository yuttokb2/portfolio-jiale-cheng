/** A view counts as a real read past this % of the article body... */
export const READ_DEPTH = 60;

/** ...and this much active time: ~30% of the estimated reading time, clamped to 20s–4min. */
export const minReadSeconds = (readingMinutes: number) =>
  Math.min(240, Math.max(20, Math.round((readingMinutes || 1) * 60 * 0.3)));

// ponytail: UA regex catches honest bots only; headless ones that fake a UA rarely run 20s+ of active time anyway.
export const isBot = (ua: string | null) =>
  !ua || /bot|crawl|spider|slurp|headless|lighthouse|preview|fetch|curl|wget|python|axios|httpclient/i.test(ua);
