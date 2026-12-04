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
      <main className="paper-grid overflow-hidden text-primary">
        <section className="relative isolate overflow-hidden bg-navy-deep text-white">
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

          <div className="container-page relative z-20">
            <div className="flex flex-col justify-center gap-8 py-12 sm:py-14 lg:min-h-125 lg:max-w-175 lg:gap-8 lg:py-12">
              <MotionReveal>
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-3">
                    <span className="type-eyebrow text-red-soft">
                      PRITCO · ESTABLISHED 2010
                    </span>
                  </div>
                  <h1 className="type-display">
                    About PRITCO
                  </h1>
                  <p className="max-w-[58ch] text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
                    PRITCO started as a trading operation in Dubai. It now
                    carries out trading and contracting work for project clients
                    in the UAE, Saudi Arabia and Iraq.
                  </p>
                </div>
              </MotionReveal>

              <div className="grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-3 sm:gap-4">
                <div className="space-y-2">
                  <p className="type-eyebrow text-red-soft">
                    MARKETS
                  </p>
                  <p className="text-[15px] font-semibold text-white sm:text-base">
                    UAE · KSA · Iraq
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="type-eyebrow text-red-soft">
                    CORE SECTORS
                  </p>
                  <p className="text-[15px] font-semibold text-white sm:text-base">
                    Energy &amp; Construction
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="type-eyebrow text-red-soft">
                    HEAD OFFICE
                  </p>
                  <p className="text-[15px] font-semibold text-white sm:text-base">
                    Dubai, UAE
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="container-page relative z-20 w-full lg:absolute lg:inset-x-0 lg:bottom-5">
            <Card className="mb-4 ml-auto flex-row w-fit max-w-full items-center justify-between gap-4 rounded-lg border border-white/10 bg-navy-deep/90 px-3 py-3 text-white ring-white/10 shadow-lg backdrop-blur-sm sm:gap-8 sm:px-4 sm:py-3.5 lg:mb-0">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  className="size-4 shrink-0 text-red-soft"
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold text-white sm:text-sm">
                  Head office · Dubai, United Arab Emirates
                </span>
              </div>
              <span className="shrink-0 text-[11px] text-white/70 sm:text-[13px]">
                Established 2010
              </span>
            </Card>
          </div>
        </section>

        <section className="paper-grid section-y">
          <div className="container-page flex flex-col gap-14 lg:gap-16">
            <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div className="lg:pr-8">
                <p className="type-eyebrow text-secondary">
                  ABOUT PRITCO
                </p>
                <h2 className="type-h2 mt-4 max-w-[15ch] text-primary">
                  How work is handled, order by order.
                </h2>
                <div className="mt-6 h-1 w-16 bg-secondary" />
              </div>

              <div className="type-lead space-y-5 text-foreground">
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
                      className="surface ring-0 inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold text-primary sm:text-[13px]"
                    >
                      <CheckCircle2
                        className="size-4 text-secondary"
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

        <section className="bg-navy-deep text-white section-y">
          <div className="container-page">
            <MotionReveal className="grid items-end gap-5 border-b border-white/15 pb-8 md:grid-cols-[1fr_300px]">
              <div>
                <p className="type-eyebrow text-red-soft">
                  PROCUREMENT SEQUENCE
                </p>
                <h2 className="type-h2 mt-3 text-white">
                  How an order is handled
                </h2>
              </div>
              <p className="text-sm leading-6 text-white/70 sm:text-base sm:leading-7">
                Prices are quoted against the client&apos;s specification.
                Work proceeds on a purchase order or contract. Delivery and
                documents follow the terms stated by the client.
              </p>
            </MotionReveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {orderSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <Card
                    role="article"
                    key={step.number}
                    className="rounded-xl bg-white/[0.04] ring-1 ring-white/10 group gap-0 min-h-65 p-5 text-white transition-colors duration-300 hover:bg-white/[0.07] sm:min-h-70 sm:p-6"
                  >
                    <div className="flex items-start justify-between">
                      <span className="type-eyebrow text-white/55">
                        STEP {step.number}
                      </span>
                      <Icon
                        className="size-5 text-white/70 transition-colors group-hover:text-white"
                        aria-hidden="true"
                      />
                    </div>
                    <div
                      className={
                        step.number === "01"
                          ? "mt-6 h-0.5 w-full bg-secondary"
                          : "mt-6 h-0.5 w-full bg-white/15"
                      }
                    />
                    <h3 className="type-h3 mt-6 text-white">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-white/70 sm:leading-7">
                      {step.text}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="paper-grid section-y">
          <div className="container-page flex justify-center">
            <MotionReveal className="w-full max-w-3xl">
              <Card
                role="article"
                className="surface ring-0 flex h-full flex-col justify-between gap-8 p-7 sm:p-9"
              >
                <div>
                  <p className="type-eyebrow text-secondary">
                    SCOPE &amp; DISCIPLINE
                  </p>
                  <h2 className="type-h2 mt-4 text-primary">
                    What PRITCO does not do
                  </h2>
                  <p className="mt-5 text-[15px] leading-7 text-foreground sm:text-base sm:leading-8">
                    Services are added only when PRITCO has the people and the
                    knowledge to carry them out. The services listed in this
                    profile are the services PRITCO offers today. If a
                    requirement falls outside them, PRITCO will say so at
                    quotation stage rather than take the order.
                  </p>
                </div>
                <div className="flex items-center gap-2 border-t border-border pt-5 text-[13px] font-semibold text-primary sm:text-sm">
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
