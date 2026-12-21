import type { RefObject } from "react";
import { gsap, MOTION_OK, SplitText, useGSAP } from "./setup";

type Scope = RefObject<HTMLElement | null>;

/**
 * Page motion, scoped to one page root:
 * - [data-split] headings rise line by line (SplitText, masked lines)
 * - [data-intro] elements fade up after the heading
 * - [data-reveal] elements fade up when scrolled into view
 * - [data-reveal-group] children fade up one after another
 * Everything is set with gsap.from(), so the content stays visible
 * if the script fails, and nothing runs when reduced motion is on.
 */
export function usePageMotion(scope: Scope) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const splits = Array.from(root.querySelectorAll<HTMLElement>("[data-split]")).map((el) =>
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, { yPercent: 110, duration: 1.1, stagger: 0.09, ease: "power4.out" }),
          }),
        );

        const intro = root.querySelectorAll<HTMLElement>("[data-intro]");
        if (intro.length) {
          gsap.from(intro, { y: 18, autoAlpha: 0, duration: 0.9, stagger: 0.08, delay: 0.35 });
        }

        root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 28,
            autoAlpha: 0,
            duration: 0.9,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        root.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
          gsap.from(Array.from(group.children), {
            y: 22,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.07,
            scrollTrigger: { trigger: group, start: "top 86%", once: true },
          });
        });

        return () => splits.forEach((s) => s.revert());
      });
      return () => mm.revert();
    },
    { scope },
  );
}

/** Draws the line through the project steps as the visitor scrolls. */
export function useStepsLine(scope: Scope, rtl: boolean) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const line = root.querySelector<HTMLElement>("[data-steps-line]");
      if (!line) return;
      const mm = gsap.matchMedia();
      mm.add(
        { wide: `${MOTION_OK} and (min-width: 901px)`, narrow: `${MOTION_OK} and (max-width: 900px)` },
        (ctx) => {
          const wide = !!ctx.conditions?.wide;
          gsap.fromTo(
            line,
            wide
              ? { scaleX: 0, scaleY: 1, transformOrigin: rtl ? "right center" : "left center" }
              : { scaleY: 0, scaleX: 1, transformOrigin: "center top" },
            {
              scaleX: 1,
              scaleY: 1,
              ease: "none",
              scrollTrigger: { trigger: root, start: "top 78%", end: wide ? "top 30%" : "bottom 60%", scrub: 0.6 },
            },
          );
          root.querySelectorAll<HTMLElement>("[data-step]").forEach((step, i) => {
            gsap.from(step, {
              y: 20,
              autoAlpha: 0,
              duration: 0.7,
              delay: wide ? i * 0.08 : 0,
              scrollTrigger: { trigger: wide ? root : step, start: wide ? "top 75%" : "top 88%", once: true },
            });
          });
        },
      );
      return () => mm.revert();
    },
    { scope, dependencies: [rtl] },
  );
}

/** Fades new content in after a choice changes (tabs, demo questions). Skips the first render. */
export function useSwapIn(scope: Scope, key: unknown, selector = "[data-swap]") {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      if (root.dataset.swapReady !== "1") {
        root.dataset.swapReady = "1";
        return;
      }
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const items = root.querySelectorAll<HTMLElement>(selector);
        if (!items.length) return;
        // fromTo with an explicit end, so a quick second click never leaves items half faded.
        gsap.fromTo(
          items,
          { y: 14, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.06, overwrite: true },
        );
      });
    },
    { scope, dependencies: [key], revertOnUpdate: false },
  );
}
