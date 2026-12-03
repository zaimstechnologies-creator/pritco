import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  CarFront,
  Boxes,
  CheckCircle2,
  ClipboardList,
  Droplets,
  Factory,
  Globe2,
  PackageCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { HomeAnimations, MotionReveal } from "@/components/home/HomeAnimations";
import { HomeImageCarousel } from "@/components/home/HomeImageCarousel";
import { HomeProjectPhotos } from "@/components/home/HomeProjectPhotos";
import { CompanyLogoCarousel } from "@/components/home/CompanyLogoCarousel";
import { Card } from "@/components/ui/card";
import profile01 from "@/components/assets/images/profile/profile-01.jpg";

const sectors = [
  {
    title: "Oil & Gas",
    description:
      "Supply of valves, pipes, tools, safety equipment and electrical and mechanical components for oil and gas projects.",
    icon: Factory,
  },
  {
    title: "Concrete Production and Supply",
    description:
      "PRITCO operates its own batch plant in the Basrah area of Iraq, with automated batching, an on-site laboratory and its own mixer and pump fleet.",
    icon: Boxes,
  },
  {
    title: "Construction and Civil Works",
    description:
      "Industrial tank construction, construction and supply projects, electrical work, civil excavation and road works, and prefab facility installations.",
    icon: Building2,
  },
  {
    title: "Fleet and Equipment Rental",
    description:
      "Concrete pumps, mixer trucks and water tankers, plus car and equipment rentals.",
    icon: Truck,
  },
  {
    title: "Water and Waste",
    description:
      "RO and wastewater treatment plants, gas and water treatment systems, waste management and jetting services, and cathodic protection.",
    icon: Droplets,
  },
  {
    title: "Import, Export and Procurement",
    description:
      "Import and export, procurement against contracts and purchase orders, international trading and logistics coordination.",
    icon: Globe2,
  },
  {
    title: "Automotive",
    description: "Auto spare parts supply, and car and equipment rentals.",
    icon: CarFront,
  },
  {
    title: "Defence Supply",
    description:
      "Defence-related material supply, including cameras, radar systems, C4ISR equipment and drones.",
    icon: ShieldCheck,
  },
] as const;
const steps = [
  [
    ClipboardList,
    "Quotation first",
    "Prices are quoted against the client's specification. The Hyundai E&C order in the appendix, for example, was placed against PRITCO's quotation dated 16 December 2023.",
  ],
  [
    PackageCheck,
    "Order in writing",
    "Work proceeds on a purchase order or contract. Four orders are reproduced in full in the appendix.",
  ],
  [
    Truck,
    "Delivery as specified",
    "Delivery terms are those on the order - DDP, DAP to site, or delivery to a named port or site - with packing as instructed by the client.",
  ],
  [
    CheckCircle2,
    "Documents on delivery",
    "Test certificates are provided where the order requires them, as on the Teega Kapal pipe order, and deliveries are inspected by the client on arrival, as set out on the HDGSK JV order.",
  ],
] as const;

export default function Home() {
  return (
    <HomeAnimations>
      <main className="paper-grid overflow-hidden bg-[#FAF8FD] text-[#122033]">
        <section className="relative isolate min-h-155 overflow-hidden bg-[#09182b] text-white sm:min-h-165">
          <Image
            src={profile01}
            alt="Illustrative refinery environment showing PRITCO branding"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,24,43,.92)_0%,rgba(9,24,43,.76)_48%,rgba(9,24,43,.30)_100%)]" />
          <div className="relative mx-auto flex min-h-155 max-w-7xl flex-col justify-between px-5 pb-6 pt-14 sm:min-h-165 sm:px-8 sm:pt-18 lg:px-12">
            <div className="grid flex-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(280px,.72fr)] lg:gap-14">
              <MotionReveal className="max-w-145">
                <p className="text-[11px] font-semibold tracking-[.2em] text-[#e7a18d]">
                  PRITCO · SINCE 2010
                </p>
                <h1 className="mt-5 font-(family-name:--font-radio-canada) text-[clamp(2.5rem,6vw,4.8rem)] leading-[.95] font-semibold tracking-[-.06em]">
                  Trusted Globally.
                  <br />
                  Building the Future
                  <br />
                  with Excellence.
                </h1>
                <p className="mt-5 max-w-115 text-[15px] leading-6 text-white/80 sm:text-[17px] sm:leading-7">
                  PRITCO is a trading and contracting company with its head
                  office in Dubai. It was established in 2010 and works mainly
                  for energy and construction projects in the United Arab
                  Emirates, Iraq and Saudi Arabia.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex min-h-12 items-center gap-3 bg-[#cf342d] px-5 text-[13px] font-semibold hover:bg-[#e34d43]"
                  >
                    Request a quotation <ArrowUpRight className="size-4" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex min-h-12 items-center border border-white/40 px-5 text-[13px] font-semibold hover:bg-white/10"
                  >
                    Explore services
                  </Link>
                </div>
              </MotionReveal>
              <HomeImageCarousel />
            </div>
            <div className="mt-7 flex items-center justify-between border-t border-white/25 pt-4">
              <span className="text-[10px] font-medium tracking-[.18em] text-white/60">
                ENERGY · CONSTRUCTION · PROCUREMENT
              </span>
              <a
                href="#capabilities"
                className="text-[10px] font-semibold tracking-[.14em] text-white/85 hover:text-white"
              >
                SCROLL TO EXPLORE ↓
              </a>
            </div>
          </div>
        </section>
        <section className="paper-grid border-b border-[#d6d2c8] bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-[#d6d2c8] px-5 sm:grid-cols-4 sm:divide-y-0 sm:px-8 lg:px-12">
            {[
              ["2010", "Established"],
              ["24", "BOC-approved fleet units"],
              ["4", "Purchase orders in the appendix"],
              ["725054", "Dubai licence number"],
            ].map(([value, label]) => (
              <div key={label} className="px-4 py-7 sm:px-7">
                <p className="font-(family-name:--font-radio-canada) text-3xl font-semibold">
                  {value}
                </p>
                <p className="mt-2 text-[11px] leading-4 text-[#62645f]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>
        <section className="paper-grid bg-[#FAF8FD] text-[#122033]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <MotionReveal className="mx-auto max-w-5xl">
              <Card
                role="article"
                className="gap-0 rounded-none border border-[#d6d2c8] border-t-4 border-t-[#cf342d] bg-[#f3f1f4] p-6 sm:p-9 lg:p-12"
              >
                <div className="flex items-center gap-3">
                  <p className="text-[10px] font-bold tracking-[.2em] text-[#b32f2b] sm:text-xs">
                    CHAIRMAN’S MESSAGE
                  </p>
                </div>
                <blockquote className="mt-6 sm:mt-8">
                  <p className="max-w-4xl font-(family-name:--font-radio-canada) text-[clamp(1.125rem,1.5vw,1.35rem)] leading-8 font-medium text-[#20314a] sm:leading-9">
                    At Prioritize General Trading LLC, our mission has always
                    been to deliver comprehensive, high-quality solutions that
                    elevate industries and communities. What began as a modest
                    trading operation has transformed into a diversified service
                    enterprise serving clients across the UAE, Saudi Arabia, and
                    the wider GCC. Our reputation is built on trust, results,
                    and relationships. We continue to invest in our people, our
                    systems, and our service delivery to ensure long-term
                    partnerships with public and private clients.
                  </p>
                </blockquote>
                <footer className="mt-8 flex flex-col gap-1 border-t border-[#d6d2c8] pt-5 sm:mt-10 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                  <div>
                    <h2 className="font-(family-name:--font-radio-canada) text-xl font-semibold text-[#122033] sm:text-2xl">
                      Mr. Hassan
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-[#20314a]">
                      Managing Director
                    </p>
                  </div>
                  <p className="text-sm font-medium leading-6 text-[#0b2553]">
                    Prioritize General Trading LLC
                  </p>
                </footer>
              </Card>
            </MotionReveal>
          </div>
        </section>
        <section className="paper-grid border-b border-[#d6d2c8] bg-[#FAF8FD] py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <p className="text-[10px] font-bold tracking-[.2em] text-[#b32f2b]">
              CLIENT LOGOS
            </p>
            <h2 className="mt-3 font-(family-name:--font-radio-canada) text-3xl font-semibold tracking-[-.04em]">
              Client logos
            </h2>
            <CompanyLogoCarousel />
            <p className="mt-4 text-xs leading-5 text-[#62645f]">
              Logos are reproduced as provided by PRITCO for identification
              only. Samsung Engineering is a different company from Samsung
              C&amp;T, whose purchase order is reproduced in Appendix C. View
              the{" "}
              <Link
                href="/clients"
                className="font-semibold text-[#0b2553] underline decoration-[#cf342d] underline-offset-2"
              >
                client and project list
              </Link>
              .
            </p>
          </div>
        </section>
        <HomeProjectPhotos />
        <section id="capabilities" className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <MotionReveal className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="text-[10px] font-bold tracking-[.2em] text-[#b32f2b]">
                  SECTORS
                </p>
                <h2 className="mt-3 font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3.3rem)] leading-[1.04] font-semibold tracking-[-.045em]">
                  Sectors.
                </h2>
              </div>
            </MotionReveal>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {sectors.map(({ title, description, icon: Icon }) => (
                <Card
                  role="article"
                  key={title}
                  className="group gap-0 rounded-none border border-[#d6d2c8] bg-[#f3f1f4] p-5 sm:p-6"
                >
                  <Icon
                    className="size-5 text-[#b32f2b]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-(family-name:--font-radio-canada) text-xl font-semibold transition-colors duration-300 group-hover:text-[#b71412] sm:text-2xl">
                    {title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-6 text-[#62645f]">
                    {description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-[#0c1b2e] py-16 text-white sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <MotionReveal>
              <h2 className="mt-3 font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3.3rem)] leading-[1.04] font-semibold tracking-[-.045em]">
                How an order is handled.
              </h2>
            </MotionReveal>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(([Icon, title, description], index) => (
                <Card
                  role="article"
                  key={title}
                  className="gap-0 rounded-none border-t border-white/20 bg-[#0c1b2e] p-5 text-white ring-white/15 first:pl-0 lg:border-l lg:first:border-l-0"
                >
                  <p className="text-sm tracking-widest text-[#e7a18d]">
                    0{index + 1}
                  </p>
                  <Icon className="mt-7 size-5 text-white/75" />
                  <h3 className="mt-5 font-(family-name:--font-radio-canada) text-xl font-medium">
                    {title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-6 text-white/65">
                    {description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
    </HomeAnimations>
  );
}
