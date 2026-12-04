"use client";

import { useRef } from "react";
import { ease, gsap, HEADER, MOTION_OK, useGSAP } from "@/components/motion/gsap";

const steps = [
  {
    title: "Quotation first",
    text: "Prices are quoted against the client's specification. The Hyundai E&C order, for example, was placed against PRITCO's quotation dated 16 December 2023.",
    field: "Against the client's specification",
    stamp: "Quoted",
  },
  {
    title: "Order in writing",
    text: "Work proceeds on a purchase order or contract. Four of these orders are summarised on the Orders & Certificates page.",
    field: "Purchase order or contract",
    stamp: "Ordered",
  },
  {
    title: "Delivery as specified",
    text: "Delivery terms are those on the order: DDP, DAP to site, or delivery to a named port or site, with packing as instructed by the client.",
    field: "DDP, DAP to site or a named port",
    stamp: "Delivered",
  },
  {
    title: "Documents on delivery",
    text: "Test certificates are provided where the order requires them, as on the Teega Kapal pipe order, and deliveries are inspected by the client on arrival, as set out on the HDGSK JV order.",
    field: "Certificates and inspection",
    stamp: "Documented",
  },
] as const;

/**
 * About, signature: the approval chain. On desktop the section pins and the
 * four order sheets file onto one pile, each stamped as it is completed.
 * On phones and under reduced motion the sheets are simply listed, each
 * already stamped.
 */
export function ApprovalChain() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const q = gsap.utils.selector(root);
        const stack = q("[data-stack]")[0];
        const sheets = q("[data-sheet]");
        const stamps = q("[data-sheet-stamp]");
        const labels = q("[data-step-label]");
        stack.setAttribute("data-stacked", "");

        gsap.set(sheets.slice(1), { yPercent: 115, autoAlpha: 0 });
        gsap.set(stamps, { autoAlpha: 0, scale: 1.8, rotation: -10 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: `top ${HEADER}px`,
            end: () => `+=${window.innerHeight * 2.6}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const active = Math.min(3, Math.floor(self.progress * 4.001));
              labels.forEach((label, i) => label.toggleAttribute("data-active", i === active));
            },
          },
        });

        steps.forEach((_, i) => {
          tl.to(stamps[i], { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.35, ease: ease.press });
          if (i < steps.length - 1) {
            tl.to(sheets[i], { scale: 0.96, autoAlpha: 0.55, duration: 0.6 }, "+=0.35")
              .to(
                sheets[i + 1],
                { yPercent: 0, autoAlpha: 1, rotation: i % 2 ? -0.8 : 0.8, duration: 0.6, ease: "power2.out" },
                "<",
              );
          }
        });
        tl.to({}, { duration: 0.4 });

        return () => stack.removeAttribute("data-stacked");
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="order-process"
      aria-labelledby="order-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[#e9ecf3] lg:flex lg:min-h-[calc(100svh-72px)] lg:items-center"
    >
      <div className="container-page grid w-full grid-cols-12 gap-x-6 py-20 lg:py-12">
        <div className="col-span-12 flex flex-col lg:col-span-4">
          <h2 id="order-heading" className="type-section text-primary">
            How an order is handled.
          </h2>
          <p className="type-lead mt-5 text-foreground">
            The same four steps on every order, from the price to the papers
            that arrive with the goods.
          </p>

          <ol aria-hidden="true" className="mt-10 hidden border-t border-primary/15 lg:block">
            {steps.map(({ title }, i) => (
              <li
                key={title}
                data-step-label
                data-active={i === 0 ? "" : undefined}
                className="flex items-center gap-3 border-b border-primary/15 py-2.5 text-[15px] text-muted-foreground transition-colors duration-300 data-active:font-semibold data-active:text-primary"
              >
                <span className="size-1.5 rounded-full bg-primary/20 transition-colors in-data-active:bg-secondary" />
                {title}
              </li>
            ))}
          </ol>
        </div>

        <ol
          data-stack
          className="col-span-12 mt-12 grid gap-5 lg:col-span-7 lg:col-start-6 lg:mt-0 lg:self-center data-stacked:*:[grid-area:1/1]"
        >
          {steps.map(({ title, text, field, stamp }) => (
            <li
              key={title}
              data-sheet
              className="sheet relative flex min-h-[19rem] flex-col p-7 sm:p-10 lg:min-h-[24rem]"
            >
              <p className="field-label border-b border-primary/12 pb-4 text-primary">{field}</p>
              <h3 className="type-row mt-8 text-primary">{title}</h3>
              <p className="mt-4 max-w-xl text-[17px] leading-[1.65] text-foreground">{text}</p>
              <div className="mt-auto flex justify-end pt-8">
                <span
                  data-sheet-stamp
                  aria-hidden="true"
                  className="inline-flex -rotate-6 items-center rounded-[4px] border-[3px] border-secondary px-4 py-1.5 font-(family-name:--font-display) text-[1.6rem] leading-none font-bold tracking-wide text-secondary uppercase [font-stretch:80%]"
                >
                  {stamp}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
