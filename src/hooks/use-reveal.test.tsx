import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useReveal } from "./use-reveal";

/**
 * Tests the useReveal IntersectionObserver state machine, including the #437
 * fix: a section whose top is already inside the viewport when the page loads
 * must stay visible instead of being hidden until the visitor scrolls.
 */

type RevealEntry = {
  isIntersecting: boolean;
  boundingClientRect: { top: number };
};

let capturedCallback: ((entries: RevealEntry[]) => void) | null = null;
let disconnected = false;

/** Minimal IntersectionObserver stand-in that captures the hook's callback. */
class MockIntersectionObserver {
  constructor(callback: (entries: RevealEntry[]) => void) {
    capturedCallback = callback;
  }
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {
    disconnected = true;
  }
  takeRecords(): RevealEntry[] {
    return [];
  }
}

/** Exposes the hook state through a data attribute for assertions. */
function TestSection() {
  const { ref, state } = useReveal();
  return <section ref={ref} data-testid="section" data-state={state} />;
}

describe("useReveal", () => {
  beforeEach(() => {
    capturedCallback = null;
    disconnected = false;
    /* Reduced-motion off and not mobile, so the observer path is reached. */
    vi.stubGlobal("matchMedia", () => ({
      matches: false,
      media: "",
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }));
    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  /* #437: a section already inside the viewport on load stays visible. */
  it("keeps a partly-visible section visible instead of hiding it", () => {
    const { getByTestId } = render(<TestSection />);
    const section = getByTestId("section");
    expect(section).toHaveAttribute("data-state", "idle");
    expect(capturedCallback).not.toBeNull();

    /* jsdom window.innerHeight is 768; top 100 is inside the viewport. */
    act(() => {
      capturedCallback?.([
        { isIntersecting: false, boundingClientRect: { top: 100 } },
      ]);
    });

    /* The fix: stays "idle" (visible) and stops observing, never "waiting". */
    expect(section).toHaveAttribute("data-state", "idle");
    expect(disconnected).toBe(true);
  });

  /* A section genuinely below the fold still waits for a scroll. */
  it("hides a section that is below the fold", () => {
    const { getByTestId } = render(<TestSection />);
    const section = getByTestId("section");

    act(() => {
      capturedCallback?.([
        { isIntersecting: false, boundingClientRect: { top: 5000 } },
      ]);
    });

    expect(section).toHaveAttribute("data-state", "waiting");
    expect(disconnected).toBe(false);
  });

  /* An intersecting section animates into view. */
  it("plays a section that is intersecting", () => {
    const { getByTestId } = render(<TestSection />);
    const section = getByTestId("section");

    act(() => {
      capturedCallback?.([
        { isIntersecting: true, boundingClientRect: { top: 100 } },
      ]);
    });

    expect(section).toHaveAttribute("data-state", "playing");
    expect(disconnected).toBe(true);
  });
});