"use client";

import Image from "next/image";
import Link from "next/link";
import pritcoLogo from "@/components/assets/images/Pritco logo.png";
import constructionImage from "@/components/assets/images/pipeline.jpg";
import treatmentImage from "@/components/assets/images/treatment.jpg";
import heroImage from "@/components/assets/images/hero.jpg";
import { useState } from "react";
import {
  FiArrowRight,
  FiClipboard,
  FiLayers,
  FiMail,
  FiMapPin,
  FiMenu,
  FiPhone,
  FiShield,
  FiTool,
  FiX,
  FiCheckCircle,
  FiBarChart2,
  FiSend,
} from "react-icons/fi";

const services = [
  {
    title: "Construction & Installation",
    subtitle: "Civil Works, Welding & Pipeline Execution",
    description:
      "Site preparation, trenching and backfilling, civil protection, welding and NDT inspection, pipeline installation, and commissioning assistance.",
    image: constructionImage,
    id: "construction",
  },
  {
    title: "Gas & Water Treatment",
    subtitle: "Process Units & Pumping Stations",
    description:
      "Dehydration gas station construction, slug catcher installation, pigging and injection stations, and industrial wastewater treatment units.",
    image: treatmentImage,
    id: "treatment",
  },
];

const processSteps = [
  {
    icon: FiClipboard,
    title: "1. Receive & Evaluate",
    description:
      "Detailed review of project specifications, terrain conditions, and tender requirements.",
  },
  {
    icon: FiLayers,
    title: "2. Engineering & Planning",
    description:
      "Technical design, material mobilization, and HSE compliance scheduling.",
  },
  {
    icon: FiTool,
    title: "3. Construction & NDT",
    description:
      "Civil works, pipeline welding, non-destructive testing, and field installation.",
  },
  {
    icon: FiCheckCircle,
    title: "4. Commissioning & Docs",
    description:
      "System testing, SCADA integration, as-built documentation, and client handover.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-[1024px] min-w-0 bg-[#FAF8FD] font-[family-name:var(--font-alata)] text-[#1B1B1F] antialiased">
      <div className="bg-[#0B2553] text-[#D9E2FF]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <span className="flex items-center gap-1.5 text-[14px] leading-5">
            <FiMapPin className="size-4" aria-hidden="true" />
            Registered in Turkey — Industrial &amp; Civil Contracting
          </span>
          <div className="hidden items-center gap-6 tabular-nums sm:flex">
            <a
              href="tel:+902124001020"
              className="flex items-center gap-1.5 text-[14px] leading-5 transition-colors hover:text-white"
            >
              <FiPhone className="size-4" aria-hidden="true" />
              +90 212 400 10 20
            </a>
            <a
              href="mailto:info@pritco.com.tr"
              className="flex items-center gap-1.5 text-[14px] leading-5 transition-colors hover:text-white"
            >
              <FiMail className="size-4" aria-hidden="true" />
              info@pritco.com.tr
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-[#C5C6D0] bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="PRITCO Home" className="shrink-0">
            <Image
              src={pritcoLogo}
              alt="PRITCO — Prioritize General Trading and Contracting"
              priority
              className="h-12 w-auto object-contain"
            />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            {[
              ["Home", "/"],
              ["Contracting Services", "/services"],
              ["About Us", "/about"],
              ["Contact", "/contact"],
            ].map(([label, href], index) => (
              <Link
                key={label}
                href={href}
                className={`text-[14px] py-2 transition-colors hover:text-[#BC0009] ${
                  index === 0 ? "font-semibold text-[#BC0009]" : "text-[#44464F]"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden h-11 items-center justify-center rounded-sm bg-[#BC0009] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#E41F1B] sm:inline-flex"
            >
              Request a Quote
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex size-10 items-center justify-center rounded-sm border border-[#C5C6D0] bg-white text-[#1B1B1F] lg:hidden"
            >
              {menuOpen ? <FiX className="size-5" /> : <FiMenu className="size-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            className="border-t border-[#C5C6D0] bg-white px-4 py-4 lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto flex max-w-7xl flex-col">
              {[
                ["Home", "/"],
                ["Contracting Services", "/services"],
                ["About Us", "/about"],
                ["Contact", "/contact"],
              ].map(([label, href], index) => (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className={`py-2 text-[14px] ${
                    index === 0 ? "text-[#BC0009]" : "text-[#1B1B1F]"
                  }`}
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex h-12 items-center justify-center rounded-sm bg-[#BC0009] px-5 text-[14px] text-white"
              >
                Request a Quote
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        <section className="relative overflow-hidden bg-[#001132] text-white">
          <div className="absolute inset-0">
            <Image
              src={heroImage}
              alt="PRITCO civil engineering and pipeline infrastructure in Turkey"
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-35"
            />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
            <div className="flex max-w-3xl flex-col gap-6">
              <div className="inline-flex self-start items-center gap-2 rounded-sm border border-[#757780] bg-[#0B2553] px-3 py-1.5 text-[#D9E2FF]">
                <span className="text-[12px] font-semibold tabular-nums">
                  REGISTERED IN TURKEY • SINCE 2010
                </span>
              </div>
              <h1 className="max-w-[760px] text-[32px] leading-[38px] font-bold tracking-[-0.5px] text-white sm:text-[52px] sm:leading-[58px] sm:tracking-[-1px]">
                Trusted Globally. Building the Future with Excellence.
              </h1>
              <p className="max-w-[680px] text-[18px] leading-7 text-[#D9E2FF]">
                PRITCO delivers turnkey civil works, pipeline installation, gas and water
                treatment stations, cathodic protection, and SCADA automation across Turkey.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-[#BC0009] px-6 text-[14px] text-white transition-colors hover:bg-[#E41F1B]"
                >
                  Request a Contracting Quote
                </Link>
                <Link
                  href="/services"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-sm border border-[#D9E2FF] px-6 text-[14px] text-white transition-colors hover:bg-[#0B2553]"
                >
                  Explore Our Services
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-[#C5C6D0] bg-white">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
              {[
                ["Since 2010", "Global Engineering Heritage"],
                ["4 Divisions", "Specialized Contracting Scopes"],
                ["100%", "Dedicated to Contracting in Turkey"],
                ["ISO & NDT", "Strict Quality & Safety Compliance"],
              ].map(([value, label]) => (
                <div key={value} className="flex flex-col gap-1">
                  <span className="text-[28px] leading-[34px] font-bold tracking-[-0.25px] text-[#001132] tabular-nums lg:text-[36px] lg:leading-[44px]">
                    {value}
                  </span>
                  <span className="text-[14px] leading-5 text-[#44464F]">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-20 bg-[#FAF8FD] py-16 sm:py-20">
          <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="flex max-w-2xl flex-col gap-2">
                <span className="text-[12px] font-semibold tracking-[0.08em] text-[#BC0009]">
                  CORE CONTRACTING SERVICES
                </span>
                <h2 className="text-[28px] leading-[34px] font-bold tracking-[-0.25px] text-[#1B1B1F] lg:text-[36px] lg:leading-[44px]">
                  Engineering Tomorrow, Installing Today
                </h2>
                <p className="text-[16px] leading-6 text-[#44464F]">
                  Focused exclusively on industrial, energy, and civil contracting across
                  Turkey—from site preparation to final commissioning.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 self-start text-[14px] font-semibold text-[#001132] hover:text-[#BC0009] md:self-auto"
              >
                View All Technical Scopes
                <FiArrowRight aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
              {services.map((service) => (
                <a
                  key={service.title}
                  id={service.id}
                  href="/services"
                  className="group flex h-full flex-col overflow-hidden rounded border border-[#C5C6D0] bg-white transition-colors hover:border-[#001132]"
                >
                  <div className="h-56 overflow-hidden bg-[#EFEDF2]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={800}
                      height={448}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                    <div className="flex flex-col gap-2">
                      <h3 className="text-[20px] leading-7 font-semibold text-[#1B1B1F] group-hover:text-[#001132]">
                        {service.title}
                      </h3>
                      <p className="text-[14px] leading-5 text-[#BC0009]">{service.subtitle}</p>
                      <p className="text-[16px] leading-6 text-[#44464F]">
                        {service.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[14px] text-[#001132]">
                      Inspect Scope
                      <FiArrowRight aria-hidden="true" />
                    </span>
                  </div>
                </a>
              ))}

              <a
                id="cathodic"
                href="/services"
                className="group flex h-full flex-col justify-between gap-4 rounded border border-[#C5C6D0] bg-white p-6 transition-colors hover:border-[#001132]"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-10 items-center justify-center rounded-sm bg-[#EFEDF2] text-[#001132]">
                      <FiShield className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[20px] leading-7 font-semibold text-[#1B1B1F] group-hover:text-[#001132]">
                        Cathodic Protection
                      </h3>
                      <p className="text-[14px] leading-5 text-[#BC0009]">
                        Corrosion Defense &amp; Asset Integrity
                      </p>
                    </div>
                  </div>
                  <p className="text-[16px] leading-6 text-[#44464F]">
                    Terrain conductivity surveys, impressed current and sacrificial anode
                    systems, hazardous environment CP, and turnkey protection for storage tanks.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[14px] text-[#001132]">
                  Inspect Scope
                  <FiArrowRight aria-hidden="true" />
                </span>
              </a>

              <a
                id="scada"
                href="/services"
                className="group flex h-full flex-col justify-between gap-4 rounded border border-[#C5C6D0] bg-white p-6 transition-colors hover:border-[#001132]"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-10 items-center justify-center rounded-sm bg-[#EFEDF2] text-[#001132]">
                      <FiBarChart2 className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[20px] leading-7 font-semibold text-[#1B1B1F] group-hover:text-[#001132]">
                        SCADA &amp; Control Systems
                      </h3>
                      <p className="text-[14px] leading-5 text-[#BC0009]">
                        Automation, DCS &amp; Telemetry
                      </p>
                    </div>
                  </div>
                  <p className="text-[16px] leading-6 text-[#44464F]">
                    Tank management systems, blending control, water and wastewater SCADA,
                    Distributed Control System (DCS) integration, and equipment condition monitoring.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[14px] text-[#001132]">
                  Inspect Scope
                  <FiArrowRight aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </section>

        <section id="process" className="scroll-mt-20 border-y border-[#C5C6D0] bg-[#F5F3F7] py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="flex flex-col gap-4 lg:col-span-5">
              <span className="text-[12px] font-semibold tracking-[0.08em] text-[#BC0009]">
                OUR WORK PROCESS
              </span>
              <h2 className="text-[28px] leading-[34px] font-bold tracking-[-0.25px] text-[#1B1B1F] lg:text-[36px] lg:leading-[44px]">
                Streamlined Execution from Evaluation to Handover
              </h2>
              <p className="text-[16px] leading-6 text-[#44464F]">
                Every contracting engagement in Turkey follows a disciplined four-stage
                engineering protocol, ensuring scope adherence, technical compliance, and
                on-schedule commissioning.
              </p>
              <div className="pt-2">
                <a
                  href="/services"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-[#001132] px-6 text-[14px] text-white transition-colors hover:bg-[#0B2553]"
                >
                  <FiShield aria-hidden="true" />
                  About PRITCO Turkey
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {processSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="flex flex-col gap-2 rounded border border-[#C5C6D0] bg-white p-6"
                  >
                    <Icon className="size-6 text-[#BC0009]" aria-hidden="true" />
                    <h3 className="text-[16px] leading-6 font-semibold text-[#1B1B1F]">
                      {step.title}
                    </h3>
                    <p className="text-[14px] leading-5 text-[#44464F]">{step.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 bg-[#0B2553] py-16 text-white">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
            <div className="flex max-w-2xl flex-col gap-2">
              <h2 className="text-[28px] leading-[34px] font-bold tracking-[-0.25px] text-white lg:text-[36px] lg:leading-[44px]">
                Unlock Your Project&apos;s Potential with a Custom Quote
              </h2>
              <p className="text-[16px] leading-6 text-[#D9E2FF]">
                Share your contracting scope or tender documents with our engineering desk
                in Istanbul for a rapid technical proposal.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-sm bg-[#BC0009] px-6 text-[14px] text-white transition-colors hover:bg-[#E41F1B]"
            >
              Request a Quote Now
              <FiSend aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#757780] bg-[#001132] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="flex flex-col gap-3">
            <span className="text-[20px] leading-7 font-bold">PRITCO</span>
            <p className="text-[14px] leading-5 text-[#D9E2FF]">
              PRITCO – Trusted Globally. Building the Future with Excellence. Since 2010.
              Registered in Turkey with a dedicated focus on industrial and civil contracting.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[16px] font-semibold">Contracting Services</h3>
            <ul className="flex flex-col gap-2 text-[14px] leading-5 text-[#D9E2FF]">
              <li><Link href="/services#construction" className="hover:text-white">Engineering &amp; Construction</Link></li>
              <li><Link href="/services#treatment" className="hover:text-white">Gas &amp; Water Treatment</Link></li>
              <li><Link href="/services#cathodic" className="hover:text-white">Cathodic Protection</Link></li>
              <li><Link href="/services#scada" className="hover:text-white">SCADA &amp; Automation</Link></li>
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[16px] font-semibold">Company</h3>
            <ul className="flex flex-col gap-2 text-[14px] leading-5 text-[#D9E2FF]">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white">Request a Quote</Link></li>
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[16px] font-semibold">Turkey Contracting Office</h3>
            <ul className="flex flex-col gap-2 text-[14px] leading-5 tabular-nums text-[#D9E2FF]">
              <li>Istanbul, Republic of Turkey</li>
              <li>+90 212 400 10 20</li>
              <li>info@pritco.com.tr</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#0B2553]">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-[14px] leading-5 text-[#D9E2FF] sm:flex-row sm:px-6 lg:px-8">
            <span>© 2026 PRITCO — Prioritize General Trading &amp; Contracting. All Rights Reserved.</span>
            <span>Turkey Contracting Division</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
