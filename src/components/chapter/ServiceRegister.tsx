"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/components/motion/gsap";

const services = [
  {
    id: "water-waste",
    title: "Water & Waste Management",
    summary: "Supply and services for water treatment, wastewater handling, jetting and cathodic protection.",
    items: [
      "RO Water Treatment Plants",
      "Wastewater Treatment Plants",
      "Gas / Water Treatment Systems",
      "Waste Management & Jetting Services",
      "Cathodic Protection",
    ],
  },
  {
    id: "manpower",
    title: "Manpower & Admin Support",
    summary: "Manpower supply for site and project work, with administrative support and staffing.",
    items: ["Skilled and Unskilled Manpower Supply", "Administrative Support & Staffing"],
  },
  {
    id: "oil-gas-supply",
    title: "Oil & Gas Material Supply",
    summary: "Materials are supplied against the specification and terms on the client’s purchase order.",
    items: ["Supply of Valves, Pipes, Tools & Safety Equipment", "Electrical & Mechanical Components"],
  },
  {
    id: "construction",
    title: "Construction & Civil Engineering",
    summary: "Construction and supply work, from excavation and road works to prefab installations and electrical work.",
    items: [
      "Industrial Tanks Construction",
      "Construction & Supply Projects",
      "Electrical Work",
      "Civil Excavation & Road Works",
      "Prefab Facility Installations",
    ],
  },
  {
    id: "engineering",
    title: "Engineering & Design Services",
    summary: "Design work in the three disciplines, SCADA integration, and drafting in 3D CAD, Revit and BIM.",
    items: [
      "Engineering Design (Civil, Mechanical, Electrical)",
      "SCADA System Integration",
      "3D CAD, Revit, and BIM Drafting",
    ],
  },
  {
    id: "transport",
    title: "Transportation & Logistics Services",
    summary: "Transport of fuel, asphalt, cement and industrial materials, raw material handling, and supply of heavy vehicles.",
    items: [
      "Fuel Transport",
      "Asphalt Transport",
      "Cement Transport",
      "Goods & Industrial Material Transport",
      "Raw Material Handling",
      "Heavy Vehicle Supply",
      "Car & People Transport",
    ],
  },
  {
    id: "automotive",
    title: "Automotive & Rental Solutions",
    summary: "Spare parts supply, and rental of cars and equipment.",
    items: ["Auto Spare Parts Supply", "Car & Equipment Rentals"],
  },
  {
    id: "procurement",
    title: "Import / Export & Global Procurement",
    summary: "Procurement against contracts and purchase orders, with trading and logistics coordinated from Dubai.",
    items: ["Import / Export Capabilities", "International Trading & Logistics Coordination"],
  },
] as const;

/**
 * Services, signature: the service register. The service name in the
 * margin flips to each line as it passes the reading line.
 */
export function ServiceRegister() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ desktop: "(min-width: 1024px)", motion: MOTION_OK }, (context) => {
        if (!context.conditions?.desktop) return;
        const q = gsap.utils.selector(root);
        const tracks = q("[data-letter-track]");
        const rows = q("[data-row]");
        const duration = context.conditions.motion ? 0.7 : 0;
        const show = (i: number) => {
          gsap.to(tracks, { yPercent: (-100 / services.length) * i, duration, ease: "expo.out", overwrite: true });
          rows.forEach((row, r) => row.toggleAttribute("data-active", r === i));
        };
        rows.forEach((row, i) =>
          ScrollTrigger.create({
            trigger: row,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (self) => self.isActive && show(i),
          }),
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="service-lines" aria-labelledby="lines-heading" className="scroll-mt-24 py-24 sm:py-32">
      <div className="container-page grid grid-cols-12 gap-x-6">
        {/* Margin: the flipping service name */}
        <aside aria-hidden="true" className="col-span-3 hidden lg:block">
          <div className="sticky top-[calc(72px+3rem)]">
            <div className="h-[9rem] overflow-hidden border-b border-primary/15">
              <div data-letter-track>
                {services.map(({ id, title }) => (
                  <p key={id} className="type-row flex h-[9rem] items-start pr-4 text-[clamp(1.5rem,2.1vw,2rem)] leading-[1.1] text-secondary">
                    {title}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div className="col-span-12 lg:col-span-9">
          <h2 id="lines-heading" data-split className="type-section text-primary">
            Eight service lines.
          </h2>

          <div className="mt-14 border-t border-primary/15">
            {services.map(({ id, title, summary, items }) => (
              <article
                key={id}
                id={id}
                data-row
                aria-labelledby={`${id}-title`}
                className="relative scroll-mt-28 border-b border-primary/15 py-12 before:absolute before:top-14 before:-left-6 before:hidden before:h-14 before:w-1 before:origin-top before:scale-y-0 before:bg-secondary before:transition-transform before:duration-500 data-active:before:scale-y-100 sm:py-14 lg:before:block"
              >
                <h3 id={`${id}-title`} className="type-row text-primary">
                  {title}
                </h3>
                <p className="mt-5 max-w-2xl text-[17px] leading-[1.65] text-foreground">{summary}</p>
                <ul className="mt-8 grid border-t border-primary/10 md:grid-cols-2 md:gap-x-8">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3 border-b border-primary/10 py-3.5 text-[16px] leading-6 text-primary">
                      <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-secondary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
