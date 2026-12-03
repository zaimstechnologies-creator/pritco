"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FiPause, FiPlay } from "react-icons/fi";
import { Card } from "@/components/ui/card";
import profile04 from "@/components/assets/images/profile/profile-04.jpg";
import profile09 from "@/components/assets/images/profile/profile-09.jpg";
import siteAerial from "@/components/assets/images/projects/site-aerial-wide.jpg";
import tankConstruction from "@/components/assets/images/projects/tank-construction-crane.jpg";

const slides = [
  { image: profile04, tag: "MATERIAL SUPPLY", title: "Pipes, valves and fittings, ready to order.", alt: "Illustrative PRITCO-branded material warehouse; not a PRITCO warehouse" },
  { image: siteAerial, tag: "CONSTRUCTION & CIVIL WORKS", title: "Storage tanks under construction.", alt: "Aerial view of storage tanks and construction work across the site" },
  { image: tankConstruction, tag: "TANK CONSTRUCTION", title: "Industrial tank construction.", alt: "Storage tanks under construction with tank roof assembly" },
  { image: profile09, tag: "FLEET", title: "Fleet and equipment.", alt: "Illustrative concrete pump; not a PRITCO unit" },
] as const;

export function HomeImageCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => { if (paused || reduced) return; const timer = window.setInterval(() => setActive((value) => (value + 1) % slides.length), 6000); return () => window.clearInterval(timer); }, [paused, reduced]);
  const slide = slides[active];
  return (
    <Card className="relative hidden h-85 rounded-none border border-white/30 bg-[#18283a] p-0 text-white ring-white/20 md:block lg:h-105">
      <figure
        aria-label="PRITCO operations gallery"
        className="relative h-full w-full"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.image.src}
            initial={reduced ? false : { opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: reduced ? 1 : 1.05 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.7 }}
            className="absolute inset-0"
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={active === 0}
              quality={90}
              sizes="(max-width: 1024px) 42vw, 500px"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-linear-to-t from-[#09182b]/95 via-[#09182b]/15 to-[#09182b]/20" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <span className="border border-white/30 bg-[#09182b]/65 px-3 py-2 text-[9px] font-semibold tracking-[.15em] text-white">
            {slide.tag}
          </span>
          <span className="text-[10px] font-semibold tracking-widest text-white/80">
            {String(active + 1).padStart(2, "0")} / 04
          </span>
        </div>
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 border-l-2 border-[#e7a18d] p-4">
          <p className="max-w-50 font-(family-name:--font-radio-canada) text-[19px] leading-tight font-medium text-white">
            {slide.title}
          </p>
          <div className="flex items-center gap-2">
            <div className="flex">
              {slides.map((item, index) => (
                <button
                  key={item.image.src}
                  aria-label={`Show image ${index + 1}`}
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                  className="cursor-pointer p-1.5"
                >
                  <span
                    className={`block h-1.5 rounded-full ${active === index ? "w-5 bg-white" : "w-1.5 bg-white/50"}`}
                  />
                </button>
              ))}
            </div>
            <button
              aria-label={paused ? "Resume gallery" : "Pause gallery"}
              onClick={() => setPaused((value) => !value)}
              className="flex size-8 cursor-pointer items-center justify-center border border-white/40 text-white"
            >
              {paused ? (
                <FiPlay className="size-3" />
              ) : (
                <FiPause className="size-3" />
              )}
            </button>
          </div>
        </figcaption>
      </figure>
    </Card>
  );
}
