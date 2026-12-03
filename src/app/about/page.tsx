import Image from "next/image";
import {
  CheckCircle2,
  FileCheck2,
  PackageCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";
import profile04 from "@/components/assets/images/profile/profile-04.jpg";
import { HomeAnimations, MotionReveal } from "@/components/home/HomeAnimations";
import { Card } from "@/components/ui/card";

export const metadata = {
  title: "About PRITCO | Prioritize General Trading & Contracting",
  description:
    "PRITCO started as a trading operation in Dubai and carries out trading and contracting work for project clients in the UAE, Saudi Arabia and Iraq.",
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
  "Delivery notes",
  "Test certificates",
  "Tax invoice",
] as const;

export default function AboutPage() {
  return (
    <HomeAnimations>
      <main className="paper-grid overflow-hidden bg-white text-[#122033]">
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

          <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-center gap-8 py-12 sm:py-14 lg:min-h-125 lg:max-w-175 lg:gap-8 lg:py-12">
              <MotionReveal>
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#ffb4a9] sm:text-xs">
                      PRITCO · ESTABLISHED 2010
                    </span>
                  </div>
                  <h1 className="font-(family-name:--font-radio-canada) text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance">
                    About PRITCO
                  </h1>
                  <p className="max-w-[58ch] text-base leading-7 text-[#b9c7df] sm:text-lg sm:leading-8">
                    PRITCO started as a trading operation in Dubai. It now
                    carries out trading and contracting work for project clients
                    in the UAE, Saudi Arabia and Iraq.
                  </p>
                </div>
              </MotionReveal>

              <div className="grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-3 sm:gap-4">
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#ffb4a9] sm:text-xs">
                    MARKETS
                  </p>
                  <p className="text-[15px] font-semibold text-white sm:text-base">
                    UAE · KSA · Iraq
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#ffb4a9] sm:text-xs">
                    CORE SECTORS
                  </p>
                  <p className="text-[15px] font-semibold text-white sm:text-base">
                    Energy &amp; Construction
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#ffb4a9] sm:text-xs">
                    HEAD OFFICE
                  </p>
                  <p className="text-[15px] font-semibold text-white sm:text-base">
                    Dubai, UAE
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:absolute lg:inset-x-0 lg:bottom-5 lg:px-8">
            <Card className="mb-4 ml-auto flex-row w-fit max-w-full items-center justify-between gap-4 rounded-lg border border-white/10 bg-[#0c1b2e]/90 px-3 py-3 text-white ring-white/10 shadow-lg backdrop-blur-sm sm:gap-8 sm:px-4 sm:py-3.5 lg:mb-0">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  className="size-4 shrink-0 text-[#ffb4a9]"
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold text-white sm:text-sm">
                  Head office · Dubai, United Arab Emirates
                </span>
              </div>
              <span className="shrink-0 text-[11px] text-[#b9c7df] sm:text-[13px]">
                Established 2010
              </span>
            </Card>
          </div>
        </section>

        <section className="paper-grid border-b border-[#d6d2c8] bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto flex max-w-7xl flex-col gap-14 px-4 sm:px-6 lg:gap-16 lg:px-8">
            <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div className="lg:pr-8">
                <p className="text-[11px] font-bold tracking-[0.18em] text-[#b71412] sm:text-xs">
                  ABOUT PRITCO
                </p>
                <h2 className="mt-4 max-w-[15ch] font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-[#122033] text-balance">
                  How work is handled, order by order.
                </h2>
                <div className="mt-6 h-1 w-16 bg-[#b71412]" />
              </div>

              <div className="space-y-5 text-base leading-7 text-[#20314a] sm:text-[17px] sm:leading-8">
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
                      className="inline-flex items-center gap-2 border border-[#d6d2c8] bg-[#f7f6f2] px-3 py-2 text-xs font-semibold text-[#122033] sm:text-[13px]"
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
          </div>
        </section>

        <section className="bg-[#09182b] py-16 text-white sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <MotionReveal className="grid items-end gap-5 border-b border-white/15 pb-8 md:grid-cols-[1fr_300px]">
              <div>
                <p className="text-[11px] font-bold tracking-[0.18em] text-[#ffb4a9] sm:text-xs">
                  PROCUREMENT SEQUENCE
                </p>
                <h2 className="mt-3 font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-white">
                  How an order is handled
                </h2>
              </div>
              <p className="text-sm leading-6 text-[#b9c7df] sm:text-base sm:leading-7">
                Prices are quoted against the client&apos;s specification.
                Work proceeds on a purchase order or contract. Delivery and
                documents follow the terms stated by the client.
              </p>
            </MotionReveal>

            <div className="mt-8 grid border-l border-white/15 sm:grid-cols-2 lg:grid-cols-4">
              {orderSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <Card
                    role="article"
                    key={step.number}
                    className="group gap-0 min-h-65 rounded-none border-r border-b border-white/15 bg-[#09182b] p-5 text-white ring-white/15 transition-colors duration-300 hover:bg-white/4.5 sm:min-h-70 sm:p-6"
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-xs font-bold tracking-[0.16em] text-white/55 sm:text-[13px]">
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
                    <h3 className="mt-6 font-(family-name:--font-radio-canada) text-xl leading-7 font-semibold text-white sm:text-[22px]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-white/70 sm:text-[15px] sm:leading-7">
                      {step.text}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="paper-grid border-b border-[#d6d2c8] bg-[#f7f6f2] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto flex max-w-7xl justify-center px-4 sm:px-6 lg:px-8">
            <MotionReveal className="w-full max-w-3xl">
              <Card
                role="article"
                className="flex h-full flex-col justify-between gap-8 rounded-none border border-[#d6d2c8] bg-[#f3f1f4] p-7 sm:p-9"
              >
                <div>
                  <p className="text-[11px] font-bold tracking-[0.18em] text-[#b71412] sm:text-xs">
                    SCOPE &amp; DISCIPLINE
                  </p>
                  <h2 className="mt-4 font-(family-name:--font-radio-canada) text-[clamp(1.9rem,3.5vw,2.75rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-[#122033]">
                    What PRITCO does not do
                  </h2>
                  <p className="mt-5 text-[15px] leading-7 text-[#20314a] sm:text-base sm:leading-8">
                    Services are added only when PRITCO has the people and the
                    knowledge to carry them out. The services listed in this
                    profile are the services PRITCO offers today. If a
                    requirement falls outside them, PRITCO will say so at
                    quotation stage rather than take the order.
                  </p>
                </div>
                <div className="flex items-center gap-2 border-t border-[#d6d2c8] pt-5 text-[13px] font-semibold text-[#0b2553] sm:text-sm">
                  <CheckCircle2 className="size-4" aria-hidden="true" />
                  If a requirement falls outside the listed services, PRITCO
                  will say so at quotation stage rather than take the order.
                </div>
              </Card>
            </MotionReveal>
          </div>
        </section>
      </main>
    </HomeAnimations>
  );
}
