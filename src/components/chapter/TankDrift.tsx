"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, HEADER, MOTION_OK, useGSAP } from "@/components/motion/gsap";
import siteAerialVertical from "@/components/assets/images/projects/site-aerial-vertical.jpg";
import siteAerialTanks from "@/components/assets/images/projects/site-aerial-tanks.jpg";
import siteAerialOverview from "@/components/assets/images/projects/site-aerial-overview.jpg";
import siteAerialOverview2 from "@/components/assets/images/projects/site-aerial-overview-2.jpg";
import siteAerialClose from "@/components/assets/images/projects/site-aerial-close.jpg";
import siteAerialAngle from "@/components/assets/images/projects/site-aerial-angle.jpg";
import siteAerialAngled from "@/components/assets/images/projects/site-aerial-angled.jpg";
import tankConstructionTimestamp1 from "@/components/assets/images/projects/tank-construction-timestamp-1.jpg";
import tankConstructionTimestamp2 from "@/components/assets/images/projects/tank-construction-timestamp-2.jpg";

const photos = [
  { image: siteAerialVertical, title: "Storage tanks under construction", alt: "Aerial view of storage tanks and construction work across the site" },
  { image: siteAerialTanks, title: "Tank construction", alt: "Aerial view of storage tanks under construction" },
  { image: siteAerialOverview, title: "Construction and supply projects", alt: "Elevated view of an industrial construction site with storage tanks" },
  { image: siteAerialOverview2, title: "Tank construction", alt: "Aerial view across tanks and industrial construction work" },
  { image: siteAerialClose, title: "Tank construction", alt: "Elevated view of a storage tank and construction work" },
  { image: siteAerialAngle, title: "Storage tanks under construction", alt: "Aerial view of tank roof assembly and construction work" },
  { image: siteAerialAngled, title: "Tank construction", alt: "Aerial view of storage tanks under construction" },
  { image: tankConstructionTimestamp1, title: "Tank construction", alt: "Industrial tank construction with a date and time embedded in the image" },
  { image: tankConstructionTimestamp2, title: "Tank construction", alt: "Industrial tank under construction with a date and time embedded in the image" },
] as const;

/** Tank construction photographs. On desktop the strip pins and drifts
    sideways as you scroll; on phones and under reduced motion it is a grid. */
export function TankDrift() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const track = root.current!.querySelector<HTMLElement>("[data-track]")!;
        track.setAttribute("data-drift", "");
        const distance = () => track.scrollWidth - window.innerWidth + 48;
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: `top ${HEADER}px`,
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        return () => track.removeAttribute("data-drift");
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="project-gallery"
      aria-labelledby="tanks-heading"
      className="scroll-mt-24 overflow-hidden bg-navy-deep py-20 text-white lg:flex lg:min-h-[calc(100svh-72px)] lg:flex-col lg:justify-center lg:py-12"
    >
      <div className="container-page grid w-full grid-cols-12 gap-x-6 gap-y-4">
        <div className="col-span-12 lg:col-span-9">
          <h2 id="tanks-heading" data-split className="type-section">
            Industrial tank construction.
          </h2>
          <p className="mt-4 max-w-2xl text-[17px] leading-[1.65] text-white/72">
            Industrial tank construction is part of PRITCO&apos;s construction
            and civil engineering work. These photographs show storage tanks
            under construction on site.
          </p>
        </div>
      </div>

      <ul
        data-track
        className="container-page mt-12 grid w-full gap-4 sm:grid-cols-2 data-drift:flex data-drift:w-max data-drift:max-w-none data-drift:gap-6 data-drift:pr-12 data-drift:pl-[max(3rem,calc((100vw-80rem)/2+3rem))]"
      >
        {photos.map(({ image, title, alt }, i) => (
          <li key={image.src} className="in-data-drift:w-[min(34rem,42vw)] in-data-drift:shrink-0">
            <figure>
              <div className={`relative overflow-hidden rounded-[4px] bg-primary ${i % 2 ? "aspect-[4/3]" : "aspect-[4/3] lg:aspect-[5/4]"}`}>
                <Image
                  src={image}
                  alt={alt}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 34rem"
                  className="object-cover"
                />
              </div>
              <figcaption className="field-label mt-3 text-white/70">{title}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
