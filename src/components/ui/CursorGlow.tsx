"use client";

import { useEffect, useRef } from "react";

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;

    if (
      !glow ||
      window.matchMedia("(pointer: fine)").matches === false ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let pointerX = -1;
    let pointerY = -1;
    let frame: number | null = null;

    const schedulePosition = () => {
      if (frame !== null) return;

      frame = window.requestAnimationFrame(() => {
        frame = null;
        glow.style.setProperty("--cursor-x", `${pointerX}px`);
        glow.style.setProperty("--cursor-y", `${pointerY}px`);
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      glow.classList.add("is-visible");
      schedulePosition();
    };

    const onPointerLeave = () => {
      pointerX = -1;
      pointerY = -1;
      glow.classList.remove("is-visible");
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);

    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave,
      );
      window.removeEventListener("blur", onPointerLeave);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={glowRef} aria-hidden="true" className="site-cursor-glow" />;
}
