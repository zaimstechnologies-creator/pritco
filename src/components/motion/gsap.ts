"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

/** The two eases of the "stamp and file" motion verb. */
export const ease = {
  /** Stamps: fast in, a little ink overshoot. */
  press: "back.out(1.6)",
  /** Sheets and lines filing into place. */
  file: "expo.out",
} as const;

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const MOTION_REDUCED = "(prefers-reduced-motion: reduce)";
/** Height of the sticky header; pinned sections start below it. */
export const HEADER = 72;

export { gsap, ScrollTrigger, SplitText, useGSAP };
