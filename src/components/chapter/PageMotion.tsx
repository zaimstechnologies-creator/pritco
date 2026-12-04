"use client";

import { ease, gsap, MOTION_OK, ScrollTrigger, SplitText, useGSAP } from "@/components/motion/gsap";

/**
 * Scroll choreography shared by the chapter pages, driven by data attributes
 * inside <main>:
 *   data-split  heading lines file up out of a mask
 *   data-file   the element (or, with data-file="children", its children)
 *               slides into place like a sheet into a tray
 *   data-stamp  pressed in like a rubber stamp
 *   data-tally  a number counts up from zero
 * Reverted automatically when the page unmounts. Nothing runs under reduced
 * motion, so all content stays visible.
 */
export function PageMotion() {
  useGSAP(() => {
    const main = document.querySelector("main");
    if (!main) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const splits: SplitText[] = [];

      main.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
        const split = SplitText.create(el, { type: "lines", mask: "lines" });
        splits.push(split);
        gsap.from(split.lines, {
          yPercent: 105,
          duration: 1,
          stagger: 0.06,
          ease: ease.file,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      main.querySelectorAll<HTMLElement>("[data-file]").forEach((el) => {
        const targets = el.dataset.file === "children" ? Array.from(el.children) : [el];
        gsap.from(targets, {
          y: 40,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.05,
          ease: ease.file,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      ScrollTrigger.batch(main.querySelectorAll("[data-stamp]"), {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.fromTo(
            batch,
            // The resting -3deg tilt is the CSS `rotate`; GSAP adds to it.
            { autoAlpha: 0, scale: 1.7, rotation: -11 },
            { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.45, stagger: 0.04, ease: ease.press },
          ),
      });

      main.querySelectorAll<HTMLElement>("[data-tally]").forEach((el) => {
        const raw = el.dataset.tally ?? "0";
        const target = Number(raw);
        const decimals = raw.split(".")[1]?.length ?? 0;
        const suffix = el.dataset.suffix ?? "";
        const counter = { v: 0 };
        gsap.to(counter, {
          v: target,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = `${counter.v.toFixed(decimals)}${suffix}`;
          },
        });
      });

      return () => splits.forEach((split) => split.revert());
    });
  });

  return null;
}
