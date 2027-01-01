"use client";

import { useEffect, useRef, useState } from "react";

/** Below Tailwind's md breakpoint, sections animate as soon as the page loads. */
const MOBILE_QUERY = "(max-width: 47.98rem)";

export function useReveal() {
  const ref = useRef<HTMLElement>(null);
  // "idle" keeps everything visible (no JavaScript or reduced motion).
  const [state, setState] = useState<"idle" | "waiting" | "playing">("idle");

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    if (window.matchMedia(MOBILE_QUERY).matches) {
      const frame = requestAnimationFrame(() => setState("playing"));
      return () => cancelAnimationFrame(frame);
    }

    // Larger screens still play when the section scrolls into view.
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("playing");
          observer.disconnect();
        } else if (entry.boundingClientRect.top < window.innerHeight) {
          // The section's top is already inside the viewport on load, so it
          // is (or is about to be) visible. Keep it shown instead of hiding
          // a heading the visitor can already see; only sections genuinely
          // below the fold wait for a scroll.
          observer.disconnect();
        } else {
          setState("waiting");
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, state };
}
