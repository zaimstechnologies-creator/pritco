"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FiPause, FiPlay } from "react-icons/fi";
import pipelineImage from "@/components/assets/images/pipeline.jpg";
import treatmentImage from "@/components/assets/images/treatment.jpg";
import cathodicImage from "@/components/assets/images/cathodic-protection-unsplash.jpg";
import scadaImage from "@/components/assets/images/scada-control-room-unsplash.jpg";

const slides = [
  {
    image: pipelineImage,
    alt: "Pipeline installation crew positioning a large steel pipe at an industrial site",
    tag: "FIELD EXECUTION",
    category: "PIPELINE SYSTEMS",
    headline: "Built in the field.",
  },
  {
    image: treatmentImage,
    alt: "Engineers and workers carrying out construction at an industrial project",
    tag: "PROCESS PLANT",
    category: "TREATMENT SYSTEMS",
    headline: "Reliable by design.",
  },
  {
    image: cathodicImage,
    alt: "Industrial process towers and pipework at a refinery",
    tag: "ASSET INTEGRITY",
    category: "CORROSION DEFENSE",
    headline: "Protection that lasts.",
  },
  {
    image: scadaImage,
    alt: "Control room operator monitoring industrial systems across multiple screens",
    tag: "CONTROL SYSTEMS",
    category: "SMART OPERATIONS",
    headline: "Control at every stage.",
  },
] as const;

export function HomeImageCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, [activeIndex, isPaused, shouldReduceMotion]);

  return (
    <figure
      aria-label="PRITCO project gallery"
      aria-roledescription="carousel"
      className="relative hidden h-90 overflow-hidden border border-white/25 bg-[#18283a] md:block lg:h-105"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={activeIndex}
          initial={
            shouldReduceMotion ? false : { opacity: 0, scale: 1.025 }
          }
          animate={{
            opacity: 1,
            scale: shouldReduceMotion ? 1 : 1.06,
          }}
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  scale: 1.02,
                  transition: {
                    opacity: { duration: 0.8 },
                    scale: { duration: 0.8 },
                  },
                }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  opacity: { duration: 0.8, ease: "easeInOut" },
                  scale: { duration: 6, ease: "linear" },
                }
          }
          className="absolute inset-0"
        >
          <Image
            src={activeSlide.image}
            alt={activeSlide.alt}
            fill
            priority={activeIndex === 0}
            sizes="(max-width: 1024px) 40vw, 480px"
            className="object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-linear-to-t from-[#09182b]/95 via-[#09182b]/15 to-[#09182b]/20" />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-5">
        <span className="inline-flex items-center gap-2 border border-white/30 bg-[#09182b]/60 px-3 py-2 text-[9px] font-semibold tracking-[0.15em] text-white backdrop-blur-sm">
          <span className="size-1.5 rounded-full bg-[#e3493e]" />
          {activeSlide.tag}
        </span>
        <span className="border border-white/30 bg-[#09182b]/60 px-2.5 py-2 text-[8px] font-semibold tracking-[0.12em] text-white/90 backdrop-blur-sm">
          04 SPECIALIST DIVISIONS
        </span>
      </div>

      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 border-l-2 border-[#e7a18d] p-4 sm:p-5">
        <div aria-live="off">
          <p className="text-[9px] font-semibold tracking-[0.17em] text-white/70">
            {activeSlide.category}
          </p>
          <p className="mt-1 font-(family-name:--font-radio-canada) text-[19px] leading-tight font-medium text-white sm:text-[22px]">
            {activeSlide.headline}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div role="group" aria-label="Choose project image" className="flex items-center">
            {slides.map((slide, index) => (
              <button
                key={slide.category}
                type="button"
                aria-label={`Show image ${index + 1}: ${slide.category.toLowerCase()}`}
                aria-pressed={index === activeIndex}
                onClick={() => setActiveIndex(index)}
                className="flex h-8 items-center px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span
                  className={`h-1.5 rounded-full transition-[width,background-color] ${
                    index === activeIndex
                      ? "w-5 bg-white"
                      : "w-1.5 bg-white/50 hover:bg-white/80"
                  }`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label={isPaused ? "Resume image carousel" : "Pause image carousel"}
            aria-pressed={isPaused}
            onClick={() => setIsPaused((paused) => !paused)}
            className="flex size-8 items-center justify-center border border-white/40 bg-[#09182b]/55 text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {isPaused ? (
              <FiPlay className="size-3.5" aria-hidden="true" />
            ) : (
              <FiPause className="size-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
