"use client";

import { useEffect, useState } from "react";

/**
 * Search-engine and link-preview crawlers render the page in a tall window
 * without scrolling, so scroll-driven animations would leave their text at
 * opacity 0. Treat them like visitors who prefer reduced motion: same
 * content, shown in its final, visible state.
 */
const CRAWLER_UA =
  /bot\b|bot\/|crawler|spider|slurp|Google-InspectionTool|Storebot-Google|facebookexternalhit|LinkedInBot|Bingbot|DuckDuckBot|YandexBot|Applebot/i;

function prefersStaticPage() {
  if (typeof window === "undefined") return false;
  if (CRAWLER_UA.test(window.navigator.userAgent)) return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useReducedMotion() {
  // Read on the first client render so animation effects never start in
  // their hidden state for crawlers. Only effects read this value, so it
  // cannot cause a hydration mismatch.
  const [reducedMotion, setReducedMotion] = useState(prefersStaticPage);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(prefersStaticPage());

    const handler = () => setReducedMotion(prefersStaticPage());
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return reducedMotion;
}
