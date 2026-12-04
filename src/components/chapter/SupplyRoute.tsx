"use client";

import Link from "next/link";
import { useRef } from "react";
import { FileText } from "lucide-react";
import { ease, gsap, HEADER, MOTION_OK, useGSAP } from "@/components/motion/gsap";

type Site = { name: string; x: number; y: number };
type Client = { company: string; location: string; order?: string };

const DUBAI = { x: 585, y: 372 };

const countries: readonly {
  id: string;
  name: string;
  summary: string;
  evidence?: string;
  sites: readonly Site[];
  clients: readonly Client[];
}[] = [
  {
    id: "iraq",
    name: "Iraq",
    summary:
      "Hyundai E&C, Hyundai Engineering, GS E&C and SK E&C in Karbala City, including the Karbala Refinery Project through HDGSK JV. PRITCO’s own batch plant and fleet operate in the Basrah area.",
    evidence: "HDGSK JV purchase order, Karbala Refinery Project: Temporary Pipes 18\" & 24\"",
    sites: [
      { name: "Karbala", x: 88, y: 76 },
      { name: "Basrah", x: 255, y: 160 },
    ],
    clients: [
      { company: "Hyundai Engineering & Construction Co., Ltd. (Hyundai E&C)", location: "Karbala City, Iraq" },
      { company: "Hyundai Engineering Co., Ltd.", location: "Karbala City, Iraq" },
      { company: "GS Engineering & Construction Corp. (GS E&C)", location: "Karbala City, Iraq" },
      { company: "SK Engineering & Construction Co., Ltd. (SK E&C), SK ecoplant", location: "Karbala City, Iraq" },
    ],
  },
  {
    id: "saudi-arabia",
    name: "Saudi Arabia",
    summary:
      "Hyundai E&C branch on the Jafurah gas development, including the Jafurah Utilities, Sulfur and Interconnecting Systems Package-3 order.",
    sites: [{ name: "Jafurah", x: 330, y: 368 }],
    clients: [
      {
        company: "Branch of Hyundai Engineering & Construction Co., Ltd.",
        location: "Saudi Jafurah Gas Project, KSA",
        order: "PO No. SACE-GEN-CAMP-0091",
      },
    ],
  },
  {
    id: "uae",
    name: "United Arab Emirates",
    summary:
      "Samsung C&T in Mirfa, Trojan General Contracting in Al Dhafra, Jereh Oil & Gas in Buhasa and the South East Project, and China Petroleum Pipeline Engineering in Habshan and Al-Dhafra.",
    sites: [
      { name: "Mirfa", x: 470, y: 408 },
      { name: "Al Dhafra", x: 512, y: 450 },
      { name: "Habshan", x: 548, y: 424 },
      { name: "Buhasa", x: 482, y: 470 },
    ],
    clients: [
      { company: "Samsung C&T Corporation", location: "Mirfa, Abu Dhabi", order: "Purchasing Order No. 0200" },
      { company: "Trojan General Contracting LLC", location: "Al Dhafra, Abu Dhabi" },
      { company: "Jereh Oil & Gas Engineering Corporation", location: "Buhasa & South East Project, Abu Dhabi" },
      { company: "China Petroleum Pipeline Engineering Company Limited (CPP)", location: "Al-Dhafra District, Habshan Zone, Abu Dhabi" },
    ],
  },
];

function routePath({ x, y }: Site) {
  const cx = (DUBAI.x + x) / 2;
  const cy = Math.min(DUBAI.y, y) - 90;
  return `M${DUBAI.x},${DUBAI.y} Q${cx},${cy} ${x},${y}`;
}

/**
 * Clients, signature: the supply route. A schematic (not to scale) of the
 * Gulf with Dubai as the origin. On desktop the section pins; scrolling
 * draws the routes to Iraq, then Saudi Arabia, then the UAE, and each
 * country's clients file into the panel. Without motion every route is
 * drawn and the countries are listed in turn.
 */
export function SupplyRoute() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        // Idle: the head office node pulses.
        gsap.fromTo(
          root.current!.querySelector("[data-pulse]"),
          { scale: 1, autoAlpha: 0.7 },
          { scale: 2.6, autoAlpha: 0, duration: 2.2, repeat: -1, ease: "power1.out", svgOrigin: `${DUBAI.x} ${DUBAI.y}` },
        );
      });

      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const q = gsap.utils.selector(root);
        const stack = q("[data-panels]")[0];
        const panels = q("[data-panel]");
        stack.setAttribute("data-stacked", "");

        gsap.set(q("[data-route]"), { strokeDashoffset: 1 });
        gsap.set(q("[data-site]"), { scale: 0, transformOrigin: "50% 50%" });
        gsap.set(panels.slice(1), { autoAlpha: 0, y: 40 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: `top ${HEADER}px`,
            end: () => `+=${window.innerHeight * 2.4}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        countries.forEach(({ id }, i) => {
          if (i > 0) {
            tl.to(panels[i - 1], { autoAlpha: 0, y: -40, duration: 0.4 })
              .to(panels[i], { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, "<0.15")
              .to(q(`[data-country-label="${countries[i - 1].id}"]`), { autoAlpha: 0.35, duration: 0.3 }, "<");
          }
          tl.to(q(`[data-route="${id}"]`), { strokeDashoffset: 0, duration: 0.8, stagger: 0.1 }, i === 0 ? 0 : "<")
            .to(q(`[data-site="${id}"]`), { scale: 1, duration: 0.3, stagger: 0.08, ease: ease.press }, "-=0.3")
            .to(panels[i].querySelectorAll("li"), { autoAlpha: 1, x: 0, duration: 0.4, stagger: 0.06 }, "<")
            .to({}, { duration: 0.6 });
        });

        gsap.set(panels.flatMap((p) => Array.from(p.querySelectorAll("li"))), { autoAlpha: 0, x: 24 });

        return () => stack.removeAttribute("data-stacked");
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="route-heading"
      className="overflow-hidden bg-navy-deep py-24 text-white lg:flex lg:min-h-[calc(100svh-72px)] lg:items-center lg:py-10"
    >
      <div className="container-page grid w-full grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-6">
          <h2 id="route-heading" data-split className="type-section">
            From Dubai to sites in three countries.
          </h2>
          <figure className="mt-8">
            <svg
              viewBox="0 0 640 500"
              role="img"
              aria-label="Schematic map: routes from the Dubai head office to Karbala and Basrah in Iraq, Jafurah in Saudi Arabia, and Mirfa, Al Dhafra, Habshan and Buhasa in Abu Dhabi."
              className="h-auto w-full lg:max-h-[52svh]"
            >
              {/* graticule */}
              <g stroke="rgb(255 255 255 / 0.07)" strokeWidth="1">
                {[80, 160, 240, 320, 400, 480, 560].map((x) => (
                  <line key={`x${x}`} x1={x} y1="0" x2={x} y2="500" />
                ))}
                {[80, 160, 240, 320, 400, 480].map((y) => (
                  <line key={`y${y}`} x1="0" y1={y} x2="640" y2={y} />
                ))}
              </g>
              <g fill="rgb(255 255 255 / 0.16)" fontSize="26" fontWeight="700" style={{ fontFamily: "var(--font-display)", fontStretch: "112%" }}>
                <text x="40" y="200">IRAQ</text>
                <text x="150" y="300">SAUDI ARABIA</text>
                <text x="420" y="320">UAE</text>
              </g>

              {countries.map(({ id, sites }) =>
                sites.map((site) => (
                  <path
                    key={`${id}-${site.name}`}
                    data-route={id}
                    d={routePath(site)}
                    pathLength={1}
                    fill="none"
                    stroke="#d91414"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray="1"
                    strokeDashoffset="0"
                  />
                )),
              )}

              {countries.map(({ id, sites }) =>
                sites.map(({ name, x, y }) => (
                  <g key={`${id}-${name}-node`} data-country-label={id}>
                    <circle data-site={id} cx={x} cy={y} r="6" fill="#fff" />
                    <text x={x} y={y - 14} textAnchor="middle" fill="rgb(255 255 255 / 0.85)" fontSize="15" fontWeight="500" style={{ fontFamily: "var(--font-body)" }}>
                      {name}
                    </text>
                  </g>
                )),
              )}

              <circle data-pulse cx={DUBAI.x} cy={DUBAI.y} r="11" fill="none" stroke="#d91414" strokeWidth="2" />
              <circle cx={DUBAI.x} cy={DUBAI.y} r="11" fill="#d91414" />
              <text x={DUBAI.x} y={DUBAI.y + 34} textAnchor="middle" fill="#fff" fontSize="16" fontWeight="700" style={{ fontFamily: "var(--font-body)" }}>
                Dubai, head office
              </text>
            </svg>
            <figcaption className="field-label mt-2 text-white/60">Schematic, not to scale.</figcaption>
          </figure>
        </div>

        <div data-panels className="col-span-12 grid gap-14 lg:col-span-6 lg:self-center data-stacked:*:[grid-area:1/1]">
          {countries.map(({ id, name, summary, evidence, clients }) => (
            <article key={id} id={id} data-panel aria-labelledby={`${id}-name`} className="scroll-mt-28">
              <p className="field-label text-red-soft">
                {clients.length} {clients.length === 1 ? "client" : "clients"} listed
              </p>
              <h3 id={`${id}-name`} className="type-row mt-2 text-[clamp(1.8rem,3vw,2.6rem)]">
                {name}
              </h3>
              <p className="mt-4 text-[16px] leading-[1.6] text-white/75">{summary}</p>
              {evidence && (
                <p className="field-label mt-4 flex gap-2.5 text-white/80">
                  <FileText aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-red-soft" />
                  {evidence}
                </p>
              )}
              <ul className="mt-6 border-t border-white/15">
                {clients.map(({ company, location, order }) => (
                  <li key={company} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-white/15 py-3.5">
                    <span>
                      <span className="block text-[16px] leading-6 font-semibold">{company}</span>
                      <span className="field-label block text-white/60">{location}</span>
                    </span>
                    {order && (
                      <Link
                        href="/documents#orders"
                        className="inline-flex -rotate-2 items-center rounded-[3px] border-2 border-secondary px-2 py-0.5 text-[12px] font-bold tracking-wide text-red-soft uppercase transition-[rotate,background-color,color] hover:rotate-0 hover:bg-secondary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        {order}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
