"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import pritcoLogo from "@/components/assets/images/pritco-logo.png";
import { gsap, MOTION_OK, useGSAP } from "@/components/motion/gsap";

// The first page a visitor opens has no curtain: its own intro plays instead.
let firstPage = true;

/** Page change: a white sheet with the PRITCO logo covers the new page, a
    red line fills under the logo, and the sheet lifts away. Skipped under
    reduced motion. */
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
      const logo = el.querySelector("[data-logo]");
      const bar = el.querySelector("[data-bar]");
      gsap
        .timeline()
        .set(el, { display: "flex", yPercent: 0 })
        .fromTo(logo, { autoAlpha: 0, y: 12, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: "power3.out" })
        .fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power2.inOut" }, "-=0.15")
        .to(el, { yPercent: -100, duration: 0.6, ease: "expo.inOut" }, "+=0.05")
        .set(el, { display: "none" });
    });
  });

  return (
    <>
      {children}
      <div
        ref={curtain}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] hidden flex-col items-center justify-center bg-white"
      >
        <div data-logo className="flex flex-col items-center">
          <Image src={pritcoLogo} alt="" priority className="h-auto w-56 sm:w-64" />
          <div className="mt-6 h-0.5 w-40 overflow-hidden rounded-full bg-primary/10">
            <div data-bar className="h-full origin-left scale-x-0 bg-secondary" />
          </div>
        </div>
      </div>
    </>
  );
}
