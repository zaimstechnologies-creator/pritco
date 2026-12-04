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
      <main className="paper-grid text-primary">
        <section className="relative isolate overflow-hidden bg-navy-deep text-white">
          <Image
            src={profile04}
            alt="Illustrative PRITCO-branded material warehouse from the company profile"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-linear-to-r from-navy-deep/95 via-navy-deep/80 to-navy-deep/50" />
          <MotionReveal className="container-page relative section-y">
            <p className="type-eyebrow text-red-soft">
              SERVICES
            </p>
            <h1 className="type-display mt-4 max-w-4xl">
              Services for energy and construction projects.
            </h1>
            <p className="type-lead mt-5 max-w-3xl text-white/80">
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
            <section className="section-y">
              <div className="container-page">
                <MotionReveal className="mb-9 max-w-3xl">
                  <p className="type-eyebrow text-secondary">
                    SERVICE SCOPE
                  </p>
                  <h2 className="type-h2 mt-3">
                    Trading, contracting and project support.
                  </h2>
                </MotionReveal>
                <div className="grid gap-4 md:grid-cols-2">
                  {serviceGroups.map(({ code, title, icon: Icon, services, summary }) => (
                    <MotionReveal key={code}>
                      <Card
                        role="article"
                        className="surface ring-0 h-full gap-0 p-6 sm:p-7"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="type-eyebrow text-secondary">
                              SERVICE {code}
                            </p>
                            <h3 className="type-h3 mt-3">
                              {title}
                            </h3>
                          </div>
                          <Icon
                            className="mt-1 size-5 shrink-0 text-secondary"
                            aria-hidden="true"
                          />
                        </div>
                        <ul className="mt-5 space-y-2 border-t border-border pt-4 text-[15px] leading-7 text-foreground">
                          {services.map((service) => (
                            <li key={service} className="flex gap-2">
                              <span className="text-secondary" aria-hidden="true">
                                •
                              </span>
                              <span>{service}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-4 text-[13px] leading-6 text-muted-foreground">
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
          className="scroll-mt-24 bg-navy-deep text-white section-y"
        >
          <div className="container-page">
            <div className="grid gap-8 lg:grid-cols-[1fr_.75fr] lg:items-start">
              <MotionReveal className="max-w-3xl">
                <p className="type-eyebrow text-red-soft">
                  DEFENCE-RELATED MATERIAL SUPPLY
                </p>
                <h2 className="type-h2 mt-3">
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
                  className="rounded-xl bg-white/[0.04] ring-1 ring-white/10 gap-0 p-5 text-white sm:p-6"
                >
                  <Icon
                    className="size-5 text-red-soft"
                    aria-hidden="true"
                  />
                  <h3 className="type-h3 mt-4">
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
