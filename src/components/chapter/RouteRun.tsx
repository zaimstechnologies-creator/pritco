"use client";

import { useRef } from "react";
import { Truck } from "lucide-react";
import { gsap, HEADER, MOTION_OK, useGSAP } from "@/components/motion/gsap";

const paragraphs = [
  "PRITCO operates its own batch plant in the Basrah project corridor in Iraq. The plant is 2.9 km from the project site it serves, a transit time of under five minutes.",
  "The short distance matters in practice. Concrete leaves the plant and reaches the pour in under five minutes, which helps preserve workability and keeps pours continuous. The route is a direct heavy-haul route used by 32-ton mixer trucks, cement bulkers and material suppliers.",
  "Production, quality checks and dispatch are run from the same base, with maintenance and site support on site. Concrete is supplied to approved technical standards, and the testing records form part of the delivery documentation.",
] as const;

const KM = 2.9;
const SECONDS = 299; // the profile states "under five minutes"

/**
 * Operations, signature: the 2.9 km run. One progress value (scroll) drives
 * the truck along the route, the red line behind it, the distance and time
 * readouts and which paragraph is in focus. At rest the truck's engine idles.
 * Without motion the run is shown complete.
 */
export function RouteRun() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
        const q = gsap.utils.selector(root);
        const track = q("[data-track]")[0];
        const runner = q("[data-runner]")[0];
        const line = q("[data-line]")[0];
        const distance = q("[data-distance]")[0];
        const time = q("[data-time]")[0];
        const paras = q("[data-para]");
        root.current!.setAttribute("data-driven", "");

        gsap.set(runner, { left: 0 });
        const idle = gsap.to(q("[data-engine]"), { y: -2, duration: 0.18, repeat: -1, yoyo: true, ease: "sine.inOut" });

        const state = { p: 0 };
        const render = () => {
          const p = state.p;
          gsap.set(runner, { x: p * (track.offsetWidth - runner.offsetWidth) });
          gsap.set(line, { scaleX: p });
          distance.textContent = (p * KM).toFixed(1);
          const s = Math.round(p * SECONDS);
          time.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
          const active = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
          paras.forEach((para, i) => para.toggleAttribute("data-active", i === active));
        };
        render();

        gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: render,
          scrollTrigger: {
            trigger: root.current,
            start: `top ${HEADER}px`,
            end: () => `+=${window.innerHeight * 1.6}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onRefresh: render,
          },
        });

        return () => {
          idle.kill();
          root.current?.removeAttribute("data-driven");
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="concrete"
      aria-labelledby="run-heading"
      className="group/run scroll-mt-24 overflow-hidden bg-navy-deep py-24 text-white md:flex md:min-h-[calc(100svh-72px)] md:items-center md:py-12"
    >
      <div className="container-page w-full">
        <div className="grid grid-cols-12 gap-x-6 gap-y-4">
          <h2 id="run-heading" data-split className="type-section col-span-12 lg:col-span-9">
            PRITCO batch plant, Basrah: 2.9 km from plant to pour.
          </h2>
        </div>

        {/* Live readouts */}
        <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-white/15 pt-6 sm:grid-cols-3">
          <div className="flex flex-col">
            <dt className="field-label order-2 mt-2 text-white/65">Distance to site, km</dt>
            <dd className="type-figure order-1" data-distance>
              2.9
            </dd>
          </div>
          <div className="flex flex-col">
            <dt className="field-label order-2 mt-2 text-white/65">Transit time, under five minutes</dt>
            <dd className="type-figure order-1" data-time>
              4:59
            </dd>
          </div>
          <div className="col-span-2 flex flex-col sm:col-span-1">
            <dt className="field-label order-2 mt-2 text-white/65">Mixer trucks on the heavy-haul route</dt>
            <dd className="type-figure order-1">32-ton</dd>
          </div>
        </dl>

        {/* The route */}
        <div aria-hidden="true" className="mt-12">
          <div className="field-label flex justify-between gap-4 text-white/70">
            <span>PRITCO batch plant</span>
            <span>Project site</span>
          </div>
          <div data-track className="relative mt-4 h-11">
            <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-[repeating-linear-gradient(90deg,rgb(255_255_255/0.35)_0_10px,transparent_10px_18px)]" />
            <div data-line className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 origin-left bg-secondary" />
            <span className="absolute top-1/2 left-0 size-3.5 -translate-y-1/2 rounded-full bg-white" />
            <span className="absolute top-1/2 right-0 size-3.5 -translate-y-1/2 rounded-full bg-secondary ring-4 ring-secondary/30" />
            <div data-runner className="absolute top-0 left-[calc(100%-2.75rem)] size-11">
              <span data-engine className="flex size-11 items-center justify-center rounded-full bg-secondary shadow-[0_8px_20px_-6px_rgb(217_20_20/0.7)]">
                <Truck className="size-5" />
              </span>
            </div>
          </div>
        </div>

        {/* The three paragraphs from the profile, in focus along the run */}
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {paragraphs.map((text, i) => (
            <p
              key={i}
              data-para
              className="border-t-2 border-white/15 pt-5 text-[16px] leading-[1.6] text-white/85 transition-[opacity,border-color] duration-500 group-data-driven/run:opacity-55 group-data-driven/run:data-active:border-secondary group-data-driven/run:data-active:opacity-100"
            >
              {text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
