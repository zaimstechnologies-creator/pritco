"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/components/motion/gsap";

// The first page a visitor opens has no curtain: its own intro plays instead.
let firstPage = true;

/** Page change: a navy sheet covers the new page, the seal presses, and the
    sheet is filed away upwards. Skipped under reduced motion. */
export default function Template({ children }: { children: ReactNode }) {
  const curtain = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = curtain.current!;
    if (firstPage) {
      firstPage = false;
      return;
    }
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const seal = el.querySelector("svg");
      gsap
        .timeline()
        .set(el, { display: "flex", yPercent: 0 })
        .fromTo(
          seal,
          { scale: 1.5, rotation: -16, autoAlpha: 0 },
          { scale: 1, rotation: 0, autoAlpha: 1, duration: 0.32, ease: "back.out(1.6)" },
        )
        .to(el, { yPercent: -100, duration: 0.6, ease: "expo.inOut" }, "+=0.08")
        .set(el, { display: "none" });
    });
  });

  return (
    <>
      {children}
      <div
        ref={curtain}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] hidden items-center justify-center bg-navy-deep"
      >
        <svg viewBox="0 0 160 160" className="size-28">
          <circle cx="80" cy="80" r="78" fill="#d91414" />
          <circle cx="80" cy="80" r="71" fill="none" stroke="rgb(255 255 255 / 0.6)" strokeWidth="1" />
          <text
            x="80"
            y="80"
            dy="0.36em"
            textAnchor="middle"
            fill="#fff"
            fontSize="30"
            fontWeight="700"
            style={{ fontFamily: "var(--font-display)", fontStretch: "80%" }}
          >
            PRITCO
          </text>
        </svg>
      </div>
    </>
  );
}
