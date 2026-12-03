import Image from "next/image";
import {
  ArrowUpRight,
  Camera,
  Compass,
  Container,
  Droplets,
  HardHat,
  Radio,
  Truck,
} from "lucide-react";
import { HomeAnimations, MotionReveal } from "@/components/home/HomeAnimations";
import profile04 from "@/components/assets/images/profile/profile-04.jpg";
import profile05 from "@/components/assets/images/profile/profile-05.jpg";
import {
  ConcreteProductionSection,
  FleetRegisterSection,
} from "@/components/services/ConcreteAndFleetSections";
import { ProjectPhotoGallery } from "@/components/services/ProjectPhotoGallery";
import { SupplyLogisticsSection } from "@/components/services/SupplyLogisticsSection";
import { Card } from "@/components/ui/card";

export const metadata = {
  title: "Services | PRITCO",
  description:
    "PRITCO services in concrete production, fleet, water and waste, manpower, oil and gas material supply, construction, logistics, procurement and defence-related material.",
};

const serviceGroups = [
  {
    code: "A",
    title: "Water & Waste Management",
    icon: Droplets,
    services: [
      "RO Water Treatment Plants",
      "Wastewater Treatment Plants",
      "Gas / Water Treatment Systems",
      "Waste Management & Jetting Services",
      "Cathodic Protection",
    ],
    summary:
      "Supply and services for water treatment, wastewater handling, jetting and cathodic protection.",
  },
  {
    code: "B",
    title: "Manpower & Admin Support",
    icon: HardHat,
    services: [
      "Skilled and Unskilled Manpower Supply",
      "Administrative Support & Staffing",
    ],
    summary:
      "Manpower supply for site and project work, with administrative support and staffing.",
  },
  {
    code: "E",
    title: "Oil & Gas Material Supply",
    icon: Container,
    services: [
      "Supply of Valves, Pipes, Tools & Safety Equipment",
      "Electrical & Mechanical Components",
    ],
    summary:
      "Materials are supplied against the specification and terms on the client’s purchase order.",
  },
  {
    code: "F",
    title: "Construction & Civil Engineering",
    icon: HardHat,
    services: [
      "Industrial Tanks Construction",
      "Construction & Supply Projects",
      "Electrical Work",
      "Civil Excavation & Road Works",
      "Prefab Facility Installations",
    ],
    summary:
      "Construction and supply work, from excavation and road works to prefab installations and electrical work.",
  },
  {
    code: "G",
    title: "Engineering & Design Services",
    icon: Compass,
    services: [
      "Engineering Design (Civil, Mechanical, Electrical)",
      "SCADA System Integration",
      "3D CAD, Revit, and BIM Drafting",
    ],
    summary:
      "Design work in the three disciplines, SCADA integration, and drafting in 3D CAD, Revit and BIM.",
  },
  {
    code: "H",
    title: "Transportation & Logistics Services",
    icon: Truck,
    services: [
      "Fuel Transport",
      "Asphalt Transport",
      "Cement Transport",
      "Goods & Industrial Material Transport",
      "Raw Material Handling",
      "Heavy Vehicle Supply",
      "Car & People Transport",
    ],
    summary:
      "Transport of fuel, asphalt, cement and industrial materials, raw material handling, and supply of heavy vehicles.",
  },
  {
    code: "I",
    title: "Automotive & Rental Solutions",
    icon: Truck,
    services: ["Auto Spare Parts Supply", "Car & Equipment Rentals"],
    summary: "Spare parts supply, and rental of cars and equipment.",
  },
  {
    code: "J",
    title: "Import / Export & Global Procurement",
    icon: Container,
    services: [
      "Import / Export Capabilities",
      "International Trading & Logistics Coordination",
    ],
    summary:
      "Procurement against contracts and purchase orders, with trading and logistics coordinated from Dubai.",
  },
] as const;

const defenceCategories = [
  {
    title: "Cameras",
    text: "Camera and surveillance equipment supplied for defence use.",
    icon: Camera,
  },
  {
    title: "Radars",
    text: "Radar systems and related equipment.",
    icon: Radio,
  },
  {
    title: "C4ISR",
    text: "Material for command, control, communications, computers, intelligence, surveillance and reconnaissance (C4ISR) requirements.",
    icon: Compass,
  },
  {
    title: "Drones",
    text: "Drones and related equipment.",
    icon: ArrowUpRight,
  },
] as const;

export default function ServicesPage() {
  return (
    <HomeAnimations>
      <main className="paper-grid bg-[#FAF8FD] text-[#122033]">
        <section className="relative isolate overflow-hidden bg-[#09182b] text-white">
          <Image
            src={profile04}
            alt="Illustrative PRITCO-branded material warehouse from the company profile"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#09182b]/95 via-[#09182b]/80 to-[#09182b]/50" />
          <MotionReveal className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <p className="text-[11px] font-semibold tracking-[.16em] text-[#ffb4a9]">
              SERVICES
            </p>
            <h1 className="mt-4 max-w-4xl font-(family-name:--font-radio-canada) text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.02] font-semibold tracking-tighter">
              Services for energy and construction projects.
            </h1>
            <p className="mt-5 max-w-3xl text-[16px] leading-7 text-white/80 sm:text-[17px]">
              Supply and services are provided against written contracts and
              purchase orders. The orders in the appendix show the terms on
              which PRITCO normally works: a stated specification, a delivery
              point and date, inspection on arrival where the client requires
              it, and payment terms stated on the order.
            </p>
          </MotionReveal>
        </section>

        <div className="paper-grid relative isolate">
          <div className="relative z-10">
            <section className="py-16 sm:py-20 lg:py-24">
              <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
                <MotionReveal className="mb-9 max-w-3xl">
                  <p className="text-[11px] font-bold tracking-[.18em] text-[#b32f2b]">
                    SERVICE SCOPE
                  </p>
                  <h2 className="mt-3 font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3rem)] leading-tight font-semibold tracking-[-.04em]">
                    Trading, contracting and project support.
                  </h2>
                </MotionReveal>
                <div className="grid gap-4 md:grid-cols-2">
                  {serviceGroups.map(({ code, title, icon: Icon, services, summary }) => (
                    <MotionReveal key={code}>
                      <Card
                        role="article"
                        className="h-full gap-0 rounded-none border border-[#d6d2c8] bg-[#f3f1f4] p-6 sm:p-7"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-[11px] font-bold tracking-[.14em] text-[#b32f2b]">
                              SERVICE {code}
                            </p>
                            <h3 className="mt-3 font-(family-name:--font-radio-canada) text-2xl font-semibold tracking-[-.03em]">
                              {title}
                            </h3>
                          </div>
                          <Icon
                            className="mt-1 size-5 shrink-0 text-[#b32f2b]"
                            aria-hidden="true"
                          />
                        </div>
                        <ul className="mt-5 space-y-2 border-t border-[#e4e1d9] pt-4 text-[14px] leading-6 text-[#20314a]">
                          {services.map((service) => (
                            <li key={service} className="flex gap-2">
                              <span className="text-[#b32f2b]" aria-hidden="true">
                                •
                              </span>
                              <span>{service}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-4 text-[13px] leading-6 text-[#62645f]">
                          {summary}
                        </p>
                      </Card>
                    </MotionReveal>
                  ))}
                </div>
              </div>
            </section>
            <SupplyLogisticsSection />
            <ConcreteProductionSection />
            <FleetRegisterSection />
            <ProjectPhotoGallery />
          </div>
        </div>

        <section
          id="defence-supply"
          className="scroll-mt-24 bg-[#0c1b2e] py-16 text-white sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_.75fr] lg:items-start">
              <MotionReveal className="max-w-3xl">
                <p className="text-[11px] font-bold tracking-[.18em] text-[#ffb4a9]">
                  DEFENCE-RELATED MATERIAL SUPPLY
                </p>
                <h2 className="mt-3 font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3rem)] leading-tight font-semibold tracking-[-.04em]">
                  Defence-related material supply
                </h2>
                <p className="mt-4 text-[15px] leading-7 text-white/75">
                  PRITCO has worked with the Ministry of Defense on the supply
                  of defence-related material. Defence orders are handled
                  against a written requirement and specification, with
                  delivery and documentation as agreed with the client. Details
                  of defence programmes, quantities and specifications are not
                  published in this profile and are provided to authorised
                  clients on request.
                </p>
              </MotionReveal>
              <MotionReveal>
                <figure className="relative h-56 overflow-hidden border border-white/15 sm:h-72">
                  <Image
                    src={profile05}
                    alt="Illustrative surveillance radar antenna of the type covered by PRITCO's defence supply work"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </figure>
              </MotionReveal>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {defenceCategories.map(({ title, text, icon: Icon }) => (
                <Card
                  role="article"
                  key={title}
                  className="gap-0 rounded-none border border-white/15 bg-[#0c1b2e] p-5 text-white ring-white/15 sm:p-6"
                >
                  <Icon
                    className="size-5 text-[#ffb4a9]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-(family-name:--font-radio-canada) text-xl font-semibold">
                    {title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-6 text-white/70">
                    {text}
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
