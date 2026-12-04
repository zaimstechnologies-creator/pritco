"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, type ReactNode } from "react";
import { ArrowDown } from "lucide-react";
import { ease, gsap, MOTION_OK, SplitText, useGSAP } from "@/components/motion/gsap";

export type Fact = {
  value: string;
  label: string;
  /** Count up from zero on load (only for quantities, never years or IDs). */
  count?: boolean;
};

/**
 * Page opener used by every inner page: the title, the lead,
 * links to the sections of the page, a photograph, and a band of key figures.
 */
export function ChapterOpener({
  title,
  lead,
  image,
  imageAlt,
  caption,
  imageFit = "cover",
  links,
  actions,
  facts,
}: {
  title: string;
  lead: string;
  image: StaticImageData;
  imageAlt: string;
  caption?: string;
  /** "contain" for document scans, which must not be cropped. */
  imageFit?: "cover" | "contain";
  links?: readonly { label: string; href: string }[];
  facts?: readonly Fact[];
  /** Buttons shown under the lead instead of section links (Home). */
  actions?: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const split = SplitText.create(q("h1"), { type: "lines", mask: "lines" });
        const tl = gsap.timeline({ defaults: { ease: ease.file } });
        tl.set(q("h1"), { autoAlpha: 1 }, 0)
          .from(split.lines, { yPercent: 105, duration: 1.1, stagger: 0.07 }, 0)
          .fromTo(q("[data-lead]"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.4)
          .fromTo(
            q("[data-photo]"),
            { autoAlpha: 1, clipPath: "inset(100% 0 0 0)" },
            { clipPath: "inset(0% 0 0 0)", duration: 1.3, ease: "expo.inOut" },
            0.2,
          )
          .fromTo(q("[data-photo] img"), { scale: 1.12 }, { scale: 1, duration: 1.8 }, 0.2);

        q("[data-count]").forEach((dd) => {
          const raw = dd.dataset.count ?? "0";
          const decimals = raw.split(".")[1]?.length ?? 0;
          const suffix = dd.dataset.suffix ?? "";
          const counter = { v: 0 };
          tl.to(
            counter,
            {
              v: Number(raw),
              duration: 1.4,
              ease: "power3.out",
              onUpdate: () => {
                dd.textContent = `${counter.v.toFixed(decimals)}${suffix}`;
              },
            },
            0.6,
          );
        });
        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative isolate overflow-hidden bg-navy-deep text-white">
      <div className="container-page grid grid-cols-12 items-center gap-x-6 gap-y-12 py-16 sm:py-20 lg:py-24">
        <div className="col-span-12 lg:col-span-6">
          <h1 data-intro className="type-hero">
            {title}
          </h1>
          <p data-lead data-intro className="type-lead mt-6 max-w-xl text-white/78">
            {lead}
          </p>
          {actions && (
            <div data-lead data-intro className="mt-10 flex flex-wrap gap-3">
              {actions}
            </div>
          )}
          {links && (
            <nav data-lead data-intro aria-label="On this page" className="mt-10">
              <ul className="flex flex-wrap gap-x-7 gap-y-3">
                {links.map(({ label: linkLabel, href }) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="group inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span className="roll">
                        <span>{linkLabel}</span>
                      </span>
                      <ArrowDown
                        aria-hidden="true"
                        className="size-4 text-red-soft transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0.5"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        <figure className="col-span-12 lg:col-span-6">
          <div
            data-photo
            data-intro
            className={`relative aspect-[4/3] overflow-hidden rounded-[4px] ${imageFit === "contain" ? "bg-white/[0.06]" : "bg-primary"}`}
          >
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              placeholder="blur"
              sizes="(max-width: 1023px) 100vw, 50vw"
              className={imageFit === "contain" ? "object-contain p-6" : "object-cover"}
            />
          </div>
          {caption && <figcaption className="field-label mt-3 text-white/60">{caption}</figcaption>}
        </figure>
      </div>

      {facts && (
        <div className="border-t border-white/10 bg-primary">
          <dl className="container-page grid grid-cols-2 lg:grid-cols-4">
            {facts.map(({ value, label: factLabel, count }, index) => {
              const match = value.match(/^([\d.]+)(.*)$/);
              return (
                <div key={factLabel} className={`flex flex-col py-7 sm:py-9 ${factCell[index] ?? ""}`}>
                  <dt className="field-label order-2 mt-2 text-white/68">{factLabel}</dt>
                  <dd
                    className="type-figure order-1 text-white"
                    data-count={count && match ? match[1] : undefined}
                    data-suffix={count && match ? match[2] : undefined}
                  >
                    {value}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      )}
    </section>
  );
}

// Cell dividers: two columns on phones, four in one row on desktop.
const factCell = [
  "pr-5",
  "border-l border-white/10 pl-5 sm:pl-8",
  "border-t border-white/10 pr-5 lg:border-t-0 lg:border-l lg:pl-8",
  "border-t border-l border-white/10 pl-5 sm:pl-8 lg:border-t-0",
] as const;
