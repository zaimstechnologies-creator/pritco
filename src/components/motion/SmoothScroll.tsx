"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap, HEADER, MOTION_REDUCED, ScrollTrigger } from "@/components/motion/gsap";

/** Lenis smooth scroll, driven by GSAP's ticker so the whole site runs on one
    clock. Off when the visitor asks for reduced motion. */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia(MOTION_REDUCED).matches) return;

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.12,
      anchors: { offset: -(HEADER + 24) },
    });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // A new page starts at the top, or at its #anchor.
  useEffect(() => {
    const lenis = lenisRef.current;
    const hash = window.location.hash;
    const target = hash ? document.querySelector<HTMLElement>(hash) : null;
    if (lenis) {
      if (target) lenis.scrollTo(target, { offset: -(HEADER + 24), immediate: true });
      else lenis.scrollTo(0, { immediate: true });
    }
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}
