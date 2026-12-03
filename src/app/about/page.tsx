import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Factory,
  FileCheck2,
  Fuel,
  PackageCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";
import profile04 from "@/components/assets/images/profile/profile-04.jpg";
import { HomeAnimations, MotionReveal } from "@/components/home/HomeAnimations";

export const metadata = {
  title: "About PRITCO | Prioritize General Trading & Contracting",
  description:
    "Learn about PRITCO's trading and contracting work across the UAE, Saudi Arabia and Iraq.",
};

const orderSteps = [
  {
    number: "01",
    icon: PackageCheck,
    title: "Quotation first",
    text: "Prices are quoted against the client's specification. The Hyundai E&C order in the appendix, for example, was placed against PRITCO's quotation dated 16 December 2023.",
  },
  {
    number: "02",
    icon: FileCheck2,
    title: "Order in writing",
    text: "Work proceeds on a purchase order or contract. Four orders are reproduced in full in the appendix.",
  },
  {
    number: "03",
    icon: Truck,
    title: "Delivery as specified",
    text: "Delivery terms are those on the order - DDP, DAP to site, or delivery to a named port or site - with packing as instructed by the client.",
  },
  {
    number: "04",
    icon: FileCheck2,
    title: "Documents on delivery",
    text: "Test certificates are provided where the order requires them, as on the Teega Kapal pipe order, and deliveries are inspected by the client on arrival, as set out on the HDGSK JV order.",
  },
] as const;

const documentation = [
  "Purchase order spec",
  "Delivery notes",
  "Test certificates",
  "Tax invoice",
] as const;

const regions = [
  {
    label: "UAE · HEAD OFFICE",
    title: "Dubai & Abu Dhabi",
    text: "Trading, procurement, and project supply for power and industrial developments, plus dedicated defence-related supply.",
    icon: Building2,
    featured: false,
  },
  {
    label: "IRAQ · OWNED ASSETS",
    title: "Basrah Batch Plant",
    text: "Owned concrete production in the Basrah area with dedicated mixer trucks, concrete pumps, and water tankers for refinery and gas work.",
    icon: Factory,
    featured: true,
  },
  {
    label: "KSA · ENERGY SUPPLY",
    title: "Jafurah Gas Field",
    text: "Contracted material and equipment supply aligned with strict purchase-order specifications and arrival inspection protocols.",
    icon: Fuel,
    featured: false,
  },
] as const;

export default function AboutPage() {
  return (
    <HomeAnimations>
      <main className="overflow-hidden bg-white text-[#122033]">
        <section className="relative isolate overflow-hidden bg-[#09182b] text-white">
          <div className="absolute inset-0 z-0">
            <Image
              src={profile04}
              alt="Illustrative industrial materials warehouse scene included in the company profile"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[center_35%] opacity-60"
            />
          </div>
          <div className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(9,24,43,.92)_0%,rgba(9,24,43,.76)_48%,rgba(9,24,43,.30)_100%)]" />

          <div className="relative z-20 mx-auto max-w-250 px-5 lg:px-0">
            <div className="flex flex-col justify-center gap-8 py-12 sm:py-14 lg:min-h-125 lg:max-w-175 lg:gap-8 lg:py-12">
              <MotionReveal>
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#ffb4a9]">
                      PRITCO · EST. 2010
                    </span>
                  </div>
                  <h1 className="font-(family-name:--font-radio-canada) text-[clamp(2.5rem,5vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance">
                    About PRITCO
                  </h1>
                  <p className="max-w-[58ch] text-[16px] leading-7 text-[#b9c7df] sm:text-[17px] sm:leading-7">
                    PRITCO started as a trading operation in Dubai. It now carries
                    out trading and contracting work for project clients in the
                    UAE, Saudi Arabia and Iraq.
                  </p>
                </div>
              </MotionReveal>

              <div className="grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-3 sm:gap-4">
                <div className="space-y-2">
                  <p className="text-[10px] font-semibold tracking-[0.16em] text-[#ffb4a9]">
                    MARKETS
                  </p>
                  <p className="text-[14px] font-semibold text-white">
                    UAE · KSA · Iraq
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] font-semibold tracking-[0.16em] text-[#ffb4a9]">
                    CORE SECTORS
                  </p>
                  <p className="text-[14px] font-semibold text-white">
                    Energy &amp; Construction
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] font-semibold tracking-[0.16em] text-[#ffb4a9]">
                    HEAD OFFICE
                  </p>
                  <p className="text-[14px] font-semibold text-white">
                    Dubai, UAE
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-20 mb-4 ml-auto mr-5 flex w-fit max-w-[calc(100%-2.5rem)] items-center justify-between gap-4 rounded-lg border border-white/10 bg-[#0c1b2e]/90 px-3 py-3 shadow-lg backdrop-blur-sm sm:mr-8 sm:gap-8 sm:px-4 sm:py-3.5 lg:absolute lg:right-6 lg:bottom-5 lg:mb-0 lg:mr-0">
            <div className="flex items-center gap-2">
              <ShieldCheck
                className="size-4 shrink-0 text-[#ffb4a9]"
                aria-hidden="true"
              />
              <span className="text-[11px] font-semibold text-white sm:text-[13px]">
                Specification-first project supply
              </span>
            </div>
            <span className="shrink-0 text-[10px] text-[#b9c7df] sm:text-[12px]">
              2010–2026
            </span>
          </div>
        </section>

        <section className="border-b border-[#d6d2c8] bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 sm:px-8 lg:gap-16 lg:px-12">
            <div
              data-gsap-stagger
              className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
            >
              <div data-gsap-reveal className="lg:pr-8">
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#b71412] sm:text-[11px]">
                  OPERATIONAL BASIS
                </p>
                <h2 className="mt-4 max-w-[15ch] font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-[#122033] text-balance">
                  Built around purchase-order precision and on-date delivery.
                </h2>
                <div className="mt-6 h-1 w-16 bg-[#b71412]" />
              </div>

              <div
                data-gsap-reveal
                className="space-y-5 text-[15px] leading-7 text-[#4d5a6d] sm:text-[16px] sm:leading-8"
              >
                <p>
                  Most of the work comes from large construction and energy
                  projects: refinery and gas work in Iraq, the Jafurah gas
                  development in Saudi Arabia, and power and industrial projects
                  in Abu Dhabi. On these projects, supply has to match the
                  specification in the purchase order, arrive on the agreed date,
                  and come with the paperwork the client asks for - delivery
                  notes, test certificates where they are required, and a tax
                  invoice. That is the basis on which PRITCO works.
                </p>
                <p>
                  In Iraq, PRITCO produces and delivers concrete from its own
                  batch plant in the Basrah area and runs the mixer trucks,
                  concrete pumps and water tankers listed in this profile. In the
                  UAE, the Dubai office handles trading, procurement and project
                  supply. Defence-related material is supplied as a separate
                  line of work, described on page 7.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {documentation.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 border border-[#d6d2c8] bg-[#f7f6f2] px-3 py-2 text-[11px] font-semibold text-[#122033]"
                    >
                      <CheckCircle2
                        className="size-4 text-[#b71412]"
                        aria-hidden="true"
                      />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid items-stretch gap-4 md:grid-cols-3">
              {regions.map((region) => {
                const Icon = region.icon;
                return (
                  <article
                    key={region.label}
                    className={
                      region.featured
                        ? "flex min-h-57.5 flex-col justify-between gap-8 bg-[#0b2553] p-6 text-white sm:p-7"
                        : "flex min-h-57.5 flex-col justify-between gap-8 border border-[#d6d2c8] bg-[#f7f6f2] p-6 text-[#122033] sm:p-7"
                    }
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={
                          region.featured
                            ? "text-[10px] font-bold tracking-[0.14em] text-[#ffb4a9]"
                            : "text-[10px] font-bold tracking-[0.14em] text-[#b71412]"
                        }
                      >
                        {region.label}
                      </span>
                      <Icon
                        className={
                          region.featured
                            ? "size-5 text-white"
                            : "size-5 text-[#0b2553]"
                        }
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3 className="font-(family-name:--font-radio-canada) text-[21px] leading-7 font-semibold">
                        {region.title}
                      </h3>
                      <p
                        className={
                          region.featured
                            ? "mt-2 text-[13px] leading-6 text-white/75"
                            : "mt-2 text-[13px] leading-6 text-[#4d5a6d]"
                        }
                      >
                        {region.text}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#09182b] py-16 text-white sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <MotionReveal className="grid items-end gap-5 border-b border-white/15 pb-8 md:grid-cols-[1fr_300px]">
              <div>
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#ffb4a9] sm:text-[11px]">
                  PROCUREMENT SEQUENCE
                </p>
                <h2 className="mt-3 font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-white">
                  How an order is handled
                </h2>
              </div>
              <p className="text-[13px] leading-6 text-[#b9c7df]">
                Every engagement moves through four verifiable stages—from
                formal specification quote to inspected delivery with full
                documentation.
              </p>
            </MotionReveal>

            <div
              data-gsap-stagger
              className="mt-8 grid border-l border-white/15 sm:grid-cols-2 lg:grid-cols-4"
            >
              {orderSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <article
                    key={step.number}
                    data-gsap-reveal
                    className="group min-h-65 border-r border-b border-white/15 p-5 transition-colors duration-300 hover:bg-white/4.5 sm:min-h-70 sm:p-6"
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-[11px] font-bold tracking-[0.16em] text-white/55">
                        STEP {step.number}
                      </span>
                      <Icon
                        className="size-5 text-[#b9c7df] transition-colors group-hover:text-white"
                        aria-hidden="true"
                      />
                    </div>
                    <div
                      className={
                        step.number === "01"
                          ? "mt-6 h-0.5 w-full bg-[#dc3228]"
                          : "mt-6 h-0.5 w-full bg-white/15"
                      }
                    />
                    <h3 className="mt-6 font-(family-name:--font-radio-canada) text-[19px] leading-6 font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[13px] leading-6 text-white/70">
                      {step.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-b border-[#d6d2c8] bg-[#f7f6f2] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl items-stretch gap-5 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-12">
            <MotionReveal className="lg:col-span-5">
              <article className="flex h-full flex-col justify-between gap-8 border border-[#d6d2c8] bg-white p-7 sm:p-9">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.18em] text-[#b71412] sm:text-[11px]">
                    SCOPE &amp; DISCIPLINE
                  </p>
                  <h2 className="mt-4 font-(family-name:--font-radio-canada) text-[clamp(1.9rem,3.5vw,2.75rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-[#122033]">
                    What PRITCO does not do
                  </h2>
                  <p className="mt-5 text-[14px] leading-7 text-[#4d5a6d] sm:text-[15px]">
                    Services are added only when PRITCO has the people and the
                    knowledge to carry them out. The services listed in this
                    profile are the services PRITCO offers today. If a
                    requirement falls outside them, PRITCO will say so at
                    quotation stage rather than take the order.
                  </p>
                </div>
                <div className="flex items-center gap-2 border-t border-[#d6d2c8] pt-5 text-[12px] font-semibold text-[#0b2553]">
                  <CheckCircle2 className="size-4" aria-hidden="true" />
                  Declined transparently at quotation stage
                </div>
              </article>
            </MotionReveal>

            <MotionReveal className="lg:col-span-7">
              <article className="flex h-full flex-col justify-between gap-10 bg-[#b71412] p-7 text-white sm:p-9">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-white/75">
                    PROJECT ENQUIRIES
                  </p>
                  <h2 className="mt-4 max-w-[15ch] font-(family-name:--font-radio-canada) text-[clamp(2rem,3.5vw,3.25rem)] leading-[1.04] font-semibold tracking-[-0.04em] text-balance">
                    Tell us the specification, quantity, location and date.
                  </h2>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/20 pt-6">
                  <Link
                    href="/contact"
                    className="inline-flex min-h-14 w-full items-center justify-between gap-8 bg-white px-5 text-[12px] font-bold tracking-[0.04em] text-[#122033] transition-colors hover:bg-[#f2eee8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-65"
                  >
                    REQUEST A QUOTATION
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                  <p className="text-[12px] font-medium text-white/80">
                    Dubai, UAE
                  </p>
                </div>
              </article>
            </MotionReveal>
          </div>
        </section>
      </main>
    </HomeAnimations>
  );
}
