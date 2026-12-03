import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  PackageCheck,
  Truck,
} from "lucide-react";
import { HomeAnimations, MotionReveal } from "@/components/home/HomeAnimations";
import { HomeImageCarousel } from "@/components/home/HomeImageCarousel";
import { CompanyLogoCarousel } from "@/components/home/CompanyLogoCarousel";
import profile01 from "@/components/assets/images/profile/profile-01.jpg";
import profile03 from "@/components/assets/images/profile/profile-03.jpg";
import profile04 from "@/components/assets/images/profile/profile-04.jpg";
import profile06 from "@/components/assets/images/profile/profile-06.jpg";
import profile08 from "@/components/assets/images/profile/profile-08.jpg";

const sectors = [
  [
    "Oil & Gas",
    "Pipes, valves, tools, safety equipment, and electrical and mechanical components.",
    profile03,
  ],
  [
    "Concrete Production",
    "Basrah batch plant, laboratory, mixers, pumps and tankers for continuous pours.",
    profile06,
  ],
  [
    "Construction & Civil Works",
    "Industrial tanks, excavation, road works, electrical work and prefab facilities.",
    profile08,
  ],
  [
    "Global Procurement",
    "Import, export, logistics coordination and materials sourced against orders.",
    profile04,
  ],
] as const;
const steps = [
  [
    ClipboardList,
    "Quote to specification",
    "We quote against the client’s stated specification and delivery requirements.",
  ],
  [
    PackageCheck,
    "Order in writing",
    "Work proceeds on a purchase order or contract with agreed scope and terms.",
  ],
  [
    Truck,
    "Delivery as specified",
    "Materials move to the named site, port or destination with instructed packing.",
  ],
  [
    CheckCircle2,
    "Documents on delivery",
    "Delivery notes, tax invoices and test certificates are supplied where required.",
  ],
] as const;

export default function Home() {
  return (
    <HomeAnimations>
      <main className="overflow-hidden bg-[#FAF8FD] text-[#122033]">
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
                  Trusted globally.
                  <br />
                  Building the future
                  <br />
                  with excellence.
                </h1>
                <p className="mt-5 max-w-115 text-[15px] leading-6 text-white/80 sm:text-[17px] sm:leading-7">
                  Trading and contracting for energy and construction projects,
                  managed from Dubai and delivered across the UAE, Iraq and
                  Saudi Arabia.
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
        <section className="border-b border-[#d6d2c8] bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-[#d6d2c8] px-5 sm:grid-cols-4 sm:divide-y-0 sm:px-8 lg:px-12">
            {[
              ["2010", "Established in Dubai"],
              ["24", "BOC-approved fleet units"],
              ["4", "Purchase orders in profile"],
              ["29.13%", "ICV certificate score"],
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
        <section className="bg-[#FAF8FD] text-[#122033]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <MotionReveal className="mx-auto max-w-5xl">
              <article className="border border-[#d6d2c8] border-t-4 border-t-[#cf342d] bg-white p-6 sm:p-9 lg:p-12">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#cf342d]" aria-hidden="true" />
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
              </article>
            </MotionReveal>
          </div>
        </section>
        <section className="border-b border-[#d6d2c8] bg-[#FAF8FD] py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <p className="text-[10px] font-bold tracking-[.2em] text-[#b32f2b]">
              CLIENT IDENTIFICATION
            </p>
            <h2 className="mt-3 font-(family-name:--font-radio-canada) text-3xl font-semibold tracking-[-.04em]">
              Companies listed in our profile
            </h2>
            <CompanyLogoCarousel />
            <p className="mt-4 text-[12px] leading-5 text-[#62645f]">
              Logos are reproduced from the company profile for identification
              only.
            </p>
          </div>
        </section>
        <section id="capabilities" className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <MotionReveal className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="text-[10px] font-bold tracking-[.2em] text-[#b32f2b]">
                  WHAT WE DO
                </p>
                <h2 className="mt-3 font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3.3rem)] leading-[1.04] font-semibold tracking-[-.045em]">
                  Practical supply and
                  <br />
                  project support.
                </h2>
              </div>
            </MotionReveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {sectors.map(([title, description, image]) => (
                <article
                  key={title}
                  className="group overflow-hidden border border-[#d6d2c8] bg-white transition duration-300 ease-out hover:-translate-y-1 hover:border-[#cf342d]/50 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(max-width:640px) 100vw,50vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-(family-name:--font-radio-canada) text-2xl font-semibold transition-colors duration-300 group-hover:text-[#b71412]">
                      {title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-6 text-[#62645f]">
                      {description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-[#0c1b2e] py-16 text-white sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <MotionReveal>
              <p className="text-[10px] font-bold tracking-[.2em] text-[#e7a18d]">
                HOW AN ORDER IS HANDLED
              </p>
              <h2 className="mt-3 font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3.3rem)] leading-[1.04] font-semibold tracking-[-.045em]">
                Clear terms from
                <br />
                quotation to delivery.
              </h2>
            </MotionReveal>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(([Icon, title, description], index) => (
                <article
                  key={title}
                  className="border-t border-white/20 p-5 first:pl-0 lg:border-l lg:first:border-l-0"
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
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-[#cf342d] text-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-16 sm:px-8 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-12">
            <div>
              <p className="text-[10px] font-bold tracking-[.2em] text-white/75">
                PROJECT ENQUIRIES
              </p>
              <h2 className="mt-3 font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3.5rem)] leading-[1.04] font-semibold tracking-[-.045em]">
                Tell us the specification,
                <br />
                quantity, location and date.
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-14 items-center justify-between gap-10 bg-white px-5 text-[12px] font-bold tracking-[.04em] text-[#122033]"
            >
              CONTACT HEAD OFFICE <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </section>
      </main>
    </HomeAnimations>
  );
}
