import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import profile01 from "@/components/assets/images/profile/profile-01.jpg";
import batchPlant from "@/components/assets/images/projects/batch-plant-overview.jpg";
import { HomeImageCarousel } from "@/components/home/HomeImageCarousel";
import { MotionReveal } from "@/components/home/HomeAnimations";
import { PageMotion } from "@/components/chapter/PageMotion";
import { SectionHead } from "@/components/chapter/parts";
import { CompanyLogoCarousel } from "@/components/home/CompanyLogoCarousel";

const facts = [
  ["2010", "Established in Dubai"],
  ["3", "Countries of project work"],
  ["24", "Fleet units, all BOC approved"],
  ["4", "Purchase orders on record"],
] as const;

const sectors = [
  ["Oil and gas", "Valves, pipes, tools, safety equipment and electrical and mechanical components for oil and gas projects."],
  ["Concrete production and supply", "PRITCO's own batch plant in the Basrah area of Iraq, with automated batching, an on-site laboratory, and its own mixer and pump fleet."],
  ["Construction and civil works", "Industrial tank construction, construction and supply projects, electrical work, civil excavation and road works, and prefab facility installations."],
  ["Fleet and equipment rental", "Concrete pumps, mixer trucks and water tankers, plus car and equipment rentals."],
  ["Water and waste", "RO and wastewater treatment plants, gas and water treatment systems, waste management and jetting services, and cathodic protection."],
  ["Import, export and procurement", "Procurement against contracts and purchase orders, with international trading and logistics coordination."],
  ["Automotive", "Auto spare parts supply, and car and equipment rentals."],
  ["Defence supply", "Defence-related material, including cameras, radar systems, C4ISR equipment and drones."],
] as const;

const plantFacts = [
  ["2.9 km", "Plant to project site"],
  ["Under 5 min", "Transit to the pour"],
  ["62 m", "Longest pump boom reach"],
  ["24 units", "Fleet, all BOC approved"],
] as const;

const steps = [
  ["Quotation first", "Prices are quoted against the client's specification."],
  ["Order in writing", "Work proceeds on a purchase order or contract."],
  ["Delivery as specified", "DDP, DAP to site, or delivery to a named port or site, packed as the client instructs."],
  ["Documents on delivery", "Test certificates where the order requires them, with inspection by the client on arrival."],
] as const;

const regions = [
  ["Iraq", "Karbala and Basrah", "Hyundai E&C, Hyundai Engineering, GS E&C and SK E&C in Karbala City, including the Karbala Refinery Project. PRITCO's batch plant and fleet operate in Basrah."],
  ["Saudi Arabia", "Jafurah", "Hyundai E&C branch on the Jafurah gas development, Utilities, Sulfur and Interconnecting Systems Package-3."],
  ["United Arab Emirates", "Abu Dhabi", "Samsung C&T in Mirfa, Trojan General Contracting in Al Dhafra, Jereh Oil & Gas in Buhasa, and China Petroleum Pipeline Engineering in Habshan."],
  ["Government", "Ministry of Defense", "Defence-related material supply: cameras, radars, C4ISR equipment and drones."],
] as const;

function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="link-arrow group">
      <span className="roll">
        <span>{children}</span>
      </span>
      <ArrowUpRight aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

export default function Home() {
  return (
    <main className="paper-grid overflow-hidden text-primary">
      <PageMotion />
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
              <h1 className="mt-5 font-(family-name:--font-display) text-[clamp(2.5rem,6vw,4.8rem)] leading-[.95] font-semibold tracking-[-.06em]">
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
      {/* Key facts */}
      <section aria-label="PRITCO at a glance" className="bg-white">
        <dl className="container-page grid grid-cols-2 lg:grid-cols-4">
          {facts.map(([value, label], index) => (
            <div
              key={label}
              className={`flex flex-col justify-center py-8 sm:py-10 ${index % 2 ? "border-l border-border pl-6 sm:pl-8" : "pr-6"} ${
                index < 2 ? "border-b border-border lg:border-b-0" : ""
              } ${index === 2 ? "lg:border-l lg:pl-8" : ""}`}
            >
              <dt className="order-2 mt-2 text-[15px] leading-5 text-muted-foreground">{label}</dt>
              <dd className="order-1 font-(family-name:--font-display) text-[clamp(2rem,3vw,2.75rem)] leading-none font-semibold tracking-[-.02em] text-primary">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* About and the chairman's message */}
      <section aria-labelledby="about-heading" className="py-24 sm:py-32">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-6">
            <SectionHead id="about-heading" title="About PRITCO.">
              <p>
                PRITCO started as a trading operation in Dubai. The work is
                practical and order-based: material supply for oil and gas
                projects, concrete production in southern Iraq, equipment and
                vehicle rental, manpower, transport and procurement.
              </p>
            </SectionHead>
            <div className="mt-8">
              <MoreLink href="/about">More about PRITCO</MoreLink>
            </div>
          </div>

          <figure data-file className="sheet self-start p-7 sm:p-10 lg:col-span-6">
            <blockquote className="border-l-2 border-secondary pl-6">
              <p className="text-[17px] leading-[1.7] text-foreground">
                At Prioritize General Trading LLC, our mission has always been to
                deliver comprehensive, high-quality solutions that elevate
                industries and communities. Our reputation is built on trust,
                results, and relationships.
              </p>
            </blockquote>
            <figcaption className="mt-6 pl-6">
              <span className="block text-[16px] font-semibold text-primary">Mr. Hassan</span>
              <span className="block text-[14px] text-muted-foreground">Managing Director, Prioritize General Trading LLC</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Sectors */}
      <section id="capabilities" aria-labelledby="sectors-heading" className="scroll-mt-24 border-t border-primary/12 bg-white/70 py-24 sm:py-32">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead id="sectors-heading" title="Sectors we work in.">
              <p>Each one is work PRITCO carries out itself or supplies against orders.</p>
            </SectionHead>
            <MoreLink href="/services">All services</MoreLink>
          </div>

          <dl data-file="children" className="mt-14 grid border-t border-primary/15 md:grid-cols-2 md:gap-x-12">
            {sectors.map(([title, text]) => (
              <div key={title} className="border-b border-primary/15 py-7">
                <dt className="type-row text-[1.25rem] text-primary">{title}</dt>
                <dd className="mt-2 max-w-xl text-[16px] leading-[1.6] text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Concrete operation */}
      <section aria-labelledby="plant-heading" className="bg-navy-deep py-24 text-white sm:py-32">
        <div className="container-page grid items-stretch gap-12 lg:grid-cols-2 lg:gap-16">
          <figure className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-primary lg:aspect-auto lg:h-full lg:min-h-[30rem]">
            <Image
              src={batchPlant}
              alt="PRITCO batch plant in the Basrah project corridor, with cement silos, the mixing tower and conveyor"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </figure>
          <div className="flex flex-col justify-center">
            <SectionHead id="plant-heading" tone="navy" title="Our own batch plant in Basrah.">
              <p>
                Concrete leaves the plant and reaches the pour in under five
                minutes, which helps preserve workability and keeps pours
                continuous.
              </p>
            </SectionHead>
            <dl data-file="children" className="mt-10 grid grid-cols-2 border-t border-white/15">
              {plantFacts.map(([value, label], i) => (
                <div key={label} className={`flex flex-col border-b border-white/15 py-6 ${i % 2 ? "border-l pl-6" : "pr-6"}`}>
                  <dt className="field-label order-2 mt-2 text-white/68">{label}</dt>
                  <dd className="type-figure order-1 text-[clamp(1.75rem,2.6vw,2.4rem)]">{value}</dd>
                </div>
              ))}
            </dl>
            <Link href="/operations" className="btn btn-primary mt-10 w-fit rounded-[4px]">
              Concrete and fleet details
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* How an order is handled */}
      <section aria-labelledby="order-heading" className="py-24 sm:py-32">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead id="order-heading" title="How an order is handled.">
              <p>The same four steps on every order, from the price to the papers that arrive with the goods.</p>
            </SectionHead>
            <MoreLink href="/documents">Orders and certificates</MoreLink>
          </div>
          <ul data-file="children" className="mt-14 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, text]) => (
              <li key={title} className="border-t-2 border-primary/15 py-7 transition-colors duration-500 hover:border-secondary">
                <h3 className="type-row text-[1.25rem] text-primary">{title}</h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Where the work is */}
      <section aria-labelledby="regions-heading" className="border-t border-primary/12 bg-white/70 py-24 sm:py-32">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead id="regions-heading" title="Where the work is." />
            <MoreLink href="/clients">Clients and project locations</MoreLink>
          </div>
          <ul data-file="children" className="mt-14 border-t border-primary/15">
            {regions.map(([name, place, text]) => (
              <li key={name} className="grid gap-x-8 gap-y-2 border-b border-primary/15 py-7 lg:grid-cols-12">
                <h3 className="type-row text-[1.25rem] text-primary lg:col-span-4">{name}</h3>
                <p className="text-[15px] font-semibold text-secondary lg:col-span-3 lg:pt-1">{place}</p>
                <p className="text-[16px] leading-[1.6] text-muted-foreground lg:col-span-5">{text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-20">
            <CompanyLogoCarousel />
          </div>
        </div>
      </section>
    </main>
  );
}
