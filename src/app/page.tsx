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
  MapPin,
  PackageCheck,
  Quote,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { HomeAnimations, MotionReveal } from "@/components/home/HomeAnimations";
import { HomeImageCarousel } from "@/components/home/HomeImageCarousel";
import { HomeProjectPhotos } from "@/components/home/HomeProjectPhotos";
import { CompanyLogoCarousel } from "@/components/home/CompanyLogoCarousel";
import profile01 from "@/components/assets/images/profile/profile-01.jpg";

const facts = [
  ["2010", "Established in Dubai"],
  ["3", "Countries with project work: UAE, Iraq, Saudi Arabia"],
  ["24", "Fleet units, all BOC approved"],
  ["4", "Purchase orders reproduced in full"],
] as const;

const principles = [
  "Supply matched to the specification on the purchase order",
  "Delivery on the agreed date, to the point named on the order",
  "Delivery notes, test certificates and a tax invoice as required",
] as const;


const regions = [
  {
    name: "Iraq",
    places: "Karbala and Basrah",
    text: "Hyundai E&C, Hyundai Engineering, GS E&C and SK E&C in Karbala City, including the Karbala Refinery Project through HDGSK JV. PRITCO's own batch plant and fleet operate in the Basrah area.",
  },
  {
    name: "Saudi Arabia",
    places: "Jafurah gas development",
    text: "Hyundai E&C branch on the Jafurah gas development, including the Jafurah Utilities, Sulfur and Interconnecting Systems Package-3 order.",
  },
  {
    name: "United Arab Emirates",
    places: "Abu Dhabi",
    text: "Samsung C&T in Mirfa, Trojan General Contracting in Al Dhafra, Jereh Oil & Gas in Buhasa and the South East Project, and China Petroleum Pipeline Engineering in Habshan.",
  },
  {
    name: "Government",
    places: "Ministry of Defense",
    text: "Defence-related material supply, including cameras, radar systems, C4ISR equipment and drones.",
  },
] as const;

function SectionHeading({ id, title, intro }: { id: string; title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <h2
        id={id}
        className="type-h2 text-primary"
      >
        {title}
      </h2>
      <div aria-hidden="true" className="mt-4 h-1 w-12 bg-secondary" />
      {intro && <p className="type-lead mt-4 text-muted-foreground">{intro}</p>}
    </div>
  );
}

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
    "Prices are quoted against the client's specification. The Hyundai E&C order, for example, was placed against PRITCO's quotation dated 16 December 2023.",
  ],
  [
    PackageCheck,
    "Order in writing",
    "Work proceeds on a purchase order or contract. Four orders are shown in full on the orders and certificates page.",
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
      <main className="paper-grid overflow-hidden text-[#122033]">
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
          <dl className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
            {facts.map(([value, label], index) => (
              <div
                key={label}
                className={`flex flex-col-reverse px-5 py-7 sm:px-8 sm:py-9 ${
                  index % 2 === 0 ? "border-r border-border" : ""
                } ${index < 2 ? "border-b border-border lg:border-b-0" : ""} ${
                  index === 1 ? "lg:border-r" : ""
                }`}
              >
                <dt className="mt-1.5 text-sm leading-5 text-muted-foreground">{label}</dt>
                <dd className="font-(family-name:--font-display) text-[clamp(1.9rem,3vw,2.6rem)] leading-none font-semibold tracking-[-.02em] text-primary">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* About PRITCO and the chairman's message */}
        <section aria-labelledby="about-heading" className="section-y">
          <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
            <MotionReveal className="lg:col-span-6">
              <SectionHeading
                id="about-heading"
                title="About PRITCO"
              />
              <p className="type-lead mt-6 text-foreground">
                PRITCO started as a trading operation in Dubai. It now carries out
                trading and contracting work for project clients in the UAE, Saudi
                Arabia and Iraq, from refinery and gas work in Iraq to the Jafurah gas
                development and power and industrial projects in Abu Dhabi.
              </p>
              <ul className="mt-7 grid gap-3">
                {principles.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-7 text-foreground">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-secondary" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="btn btn-outline mt-9"
              >
                More about PRITCO
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </MotionReveal>

            <MotionReveal className="lg:col-span-6">
              <figure className="surface relative overflow-hidden p-7 sm:p-9">
                <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-secondary" />
                <Quote aria-hidden="true" className="size-7 text-secondary" />
                <blockquote className="mt-5">
                  <p className="type-lead text-foreground">
                    At Prioritize General Trading LLC, our mission has always been to
                    deliver comprehensive, high-quality solutions that elevate
                    industries and communities. What began as a modest trading
                    operation has transformed into a diversified service enterprise
                    serving clients across the UAE, Saudi Arabia, and the wider GCC.
                    Our reputation is built on trust, results, and relationships. We
                    continue to invest in our people, our systems, and our service
                    delivery to ensure long-term partnerships with public and private
                    clients.
                  </p>
                </blockquote>
                <figcaption className="mt-8 border-t border-border pt-5">
                  <span className="block font-(family-name:--font-display) text-lg font-semibold text-primary">
                    Mr. Hassan
                  </span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">
                    Managing Director, Prioritize General Trading LLC
                  </span>
                </figcaption>
              </figure>

            </MotionReveal>
          </div>
        </section>

        {/* Sectors */}
        <section
          id="capabilities"
          aria-labelledby="sectors-heading"
          className="scroll-mt-24 section-y"
        >
          <div className="container-page">
            <MotionReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                id="sectors-heading"
                title="Sectors we work in"
                intro="Each one is work PRITCO carries out itself or supplies against orders."
              />
              <Link
                href="/services"
                className="link-arrow shrink-0 self-start md:self-auto"
              >
                All services
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </MotionReveal>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {sectors.map(({ title, description, icon: Icon }) => (
                <li
                  key={title}
                  className="surface group relative flex flex-col overflow-hidden p-6 transition-shadow duration-300 hover:shadow-[0_20px_40px_-28px_rgb(11_37_83/0.5)]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-secondary transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <span className="inline-flex size-11 items-center justify-center rounded-md bg-primary/6 text-primary transition-colors duration-300 group-hover:bg-secondary group-hover:text-white">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="type-h3 mt-5 text-primary">
                    {title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-7 text-muted-foreground">
                    {description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <HomeProjectPhotos />
        <section
          aria-labelledby="order-process"
          className="bg-navy-deep text-white section-y"
        >
          <div className="container-page">
            <MotionReveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <h2
                id="order-process"
                className="type-h2 lg:col-span-6"
              >
                How an order is handled
              </h2>
              <p className="max-w-xl text-[15px] leading-7 text-white/70 lg:col-span-6 lg:justify-self-end">
                Supply has to match the specification in the purchase order, arrive
                on the agreed date, and come with the paperwork the client asks for.
                Every order follows the same four steps.
              </p>
            </MotionReveal>

            <ol className="mt-12 grid gap-0 lg:mt-16 lg:grid-cols-4 lg:gap-8">
              {steps.map(([Icon, title, description], index) => {
                const last = index === steps.length - 1;
                return (
                  <li
                    key={title}
                    className="relative grid grid-cols-[3rem_1fr] gap-x-5 pb-10 last:pb-0 lg:block lg:pb-0"
                  >
                    {/* Connector: vertical rail on mobile, horizontal line on desktop */}
                    {!last && (
                      <span
                        aria-hidden="true"
                        className="absolute top-12 bottom-0 left-6 w-px bg-white/20 lg:top-6 lg:right-[-2rem] lg:bottom-auto lg:left-12 lg:h-px lg:w-auto"
                      />
                    )}
                    <span className="relative z-10 flex size-12 items-center justify-center rounded-full border-2 border-secondary bg-navy-deep font-(family-name:--font-display) text-lg font-semibold tabular-nums">
                      {index + 1}
                    </span>
                    <div className="lg:mt-8">
                      <div className="flex items-center gap-3 pt-2.5 lg:pt-0">
                        <Icon
                          className="size-5 shrink-0 text-white/60"
                          aria-hidden="true"
                        />
                        <h3 className="type-h3">
                          {title}
                        </h3>
                      </div>
                      <p className="mt-3 text-[15px] leading-7 text-white/70">
                        {description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-2xl text-[15px] leading-7 text-white/60">
                The four purchase orders referred to here are reproduced in full,
                with PRITCO&apos;s quotation and certificates.
              </p>
              <Link
                href="/documents"
                className="btn btn-light shrink-0"
              >
                View orders &amp; certificates
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
        {/* Clients and project locations */}
        <section aria-labelledby="clients-heading" className="section-y">
          <div className="container-page">
            <MotionReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                id="clients-heading"
                title="Where the work is"
                intro="Project clients in Iraq, Saudi Arabia and the UAE, and defence supply for government."
              />
              <Link
                href="/clients"
                className="link-arrow shrink-0 self-start md:self-auto"
              >
                Clients and project list
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </MotionReveal>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {regions.map(({ name, places, text }) => (
                <li key={name} className="surface flex flex-col p-6">
                  <h3 className="type-h3 flex items-center gap-2 text-primary">
                    <MapPin aria-hidden="true" className="size-4.5 text-secondary" />
                    {name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-secondary">{places}</p>
                  <p className="mt-4 border-t border-border pt-4 text-[15px] leading-7 text-muted-foreground">
                    {text}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-16 border-t border-border pt-12">
              <CompanyLogoCarousel />
            </div>
          </div>
        </section>
      </main>
    </HomeAnimations>
  );
}
