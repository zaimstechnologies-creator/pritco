import Image from "next/image";
import { MotionReveal } from "@/components/home/HomeAnimations";
import { Card } from "@/components/ui/card";
import batchPlant from "@/components/assets/images/projects/batch-plant-overview.jpg";

const fleet = [
  {
    number: "01",
    category: "Concrete pump",
    make: "SANY",
    capacity: "62 m boom reach",
    year: "Temporary inspection",
  },
  {
    number: "02",
    category: "Concrete pump",
    make: "Putzmeister",
    capacity: "42 m boom reach",
    year: "2012",
  },
  {
    number: "03",
    category: "Concrete pump",
    make: "Putzmeister",
    capacity: "36 m boom reach",
    year: "2006",
  },
  {
    number: "04",
    category: "Concrete pump",
    make: "SCHWING",
    capacity: "34 m boom reach",
    year: "2014",
  },
  {
    number: "05",
    category: "Concrete pump",
    make: "Putzmeister",
    capacity: "34 m boom reach",
    year: "2011",
  },
  {
    number: "06",
    category: "Concrete pump",
    make: "Putzmeister",
    capacity: "34 m boom reach",
    year: "Temporary inspection",
  },
  ...[
    ["07", "2019"],
    ["08", "2019"],
    ["09", "2019"],
    ["10", "2018"],
    ["11", "2013"],
    ["12", "2013"],
    ["13", "2012"],
    ["14", "2010"],
    ["15", "2010"],
    ["16", "2010"],
    ["17", "2009"],
    ["18", "2008"],
    ["19", "2007"],
    ["20", "2006"],
    ["21", "2006"],
    ["22", "2005"],
  ].map(([number, year]) => ({
    number,
    category: "Mixer truck",
    make: "Mercedes-Benz",
    capacity: "10 m³",
    year,
  })),
  {
    number: "23",
    category: "Water tanker",
    make: "Mercedes-Benz",
    capacity: "21.5 tonnes",
    year: "2017",
  },
  {
    number: "24",
    category: "Water tanker",
    make: "MAN",
    capacity: "20 tonnes",
    year: "2012",
  },
] as const;

const operationFacts = [
  {
    label: "Distance to site",
    value: "2.9 km",
  },
  {
    label: "Transit time",
    value: "Under 5 minutes",
  },
  {
    label: "Production control",
    value:
      "ELKON plant with PLC/SCADA control and real-time weighing of aggregates, cement, water and admixtures",
  },
  {
    label: "Quality control",
    value:
      "On-site laboratory, fresh concrete checks, and strength-age testing documentation",
  },
  {
    label: "On site",
    value:
      "Material storage, conveyors, maintenance warehouse, administration and HSE facilities",
  },
  {
    label: "Delivery fleet",
    value:
      "PRITCO mixer trucks, concrete pumps and water tankers - see the fleet register below",
  },
] as const;

export function ConcreteProductionSection() {
  return (
    <section
      id="concrete"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:items-start lg:gap-14 lg:px-12">
        <MotionReveal>
          <Card className="gap-0 rounded-none border border-[#d6d2c8] bg-[#0c1b2e] p-0">
            <figure className="relative min-h-75 sm:min-h-105">
              <Image
                src={batchPlant}
                alt="ELKON batch plant in the Basrah project corridor in Iraq."
                fill
                quality={90}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </figure>
          </Card>
        </MotionReveal>

        <MotionReveal>
          <p className="text-[11px] font-bold tracking-[.18em] text-[#b32f2b]">
            CONCRETE PRODUCTION - IRAQ
          </p>
          <h2 className="mt-3 font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3rem)] leading-tight font-semibold tracking-[-.04em]">
            PRITCO batch plant, Basrah.
          </h2>
          <p className="mt-5 text-[15px] leading-7 text-[#20314a]">
            PRITCO operates its own batch plant in the Basrah project corridor
            in Iraq. The plant is 2.9 km from the project site it serves, a
            transit time of under five minutes.
          </p>
          <p className="mt-4 text-[15px] leading-7 text-[#20314a]">
            The short distance matters in practice. Concrete leaves the plant
            and reaches the pour in under five minutes, which helps preserve
            workability and keeps pours continuous. The route is a direct
            heavy-haul route used by 32-ton mixer trucks, cement bulkers and
            material suppliers.
          </p>
          <p className="mt-4 text-[15px] leading-7 text-[#20314a]">
            Production, quality checks and dispatch are run from the same base,
            with maintenance and site support on site. Concrete is supplied to
            approved technical standards, and the testing records form part of
            the delivery documentation.
          </p>
          <Card className="mt-7 gap-0 rounded-none border border-[#d6d2c8] bg-[#f3f1f4] p-0">
            <dl className="divide-y divide-[#d6d2c8]">
              {operationFacts.map(({ label, value }) => (
                <div
                  key={label}
                  className="grid gap-1 px-4 py-4 sm:grid-cols-[150px_1fr] sm:gap-5"
                >
                  <dt className="text-[12px] font-semibold text-[#0b2553]">
                    {label}
                  </dt>
                  <dd className="text-[13px] leading-6 text-[#20314a]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>
        </MotionReveal>
      </div>
    </section>
  );
}

export function FleetRegisterSection() {
  return (
    <section id="fleet" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <MotionReveal className="flex flex-col justify-between gap-5 border-b border-[#d6d2c8] pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold tracking-[.18em] text-[#b32f2b]">
              FLEET AND EQUIPMENT
            </p>
            <h2 className="mt-3 font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3rem)] leading-tight font-semibold tracking-[-.04em]">
              Fleet register
            </h2>
          </div>
          <p className="text-sm font-semibold text-[#0b2553]">
            24 units · Every listed unit is BOC Approved
          </p>
        </MotionReveal>

        <Card className="mt-7 gap-0 rounded-none border border-[#d6d2c8] bg-[#f3f1f4] p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-190 border-collapse text-left text-[13px]">
            <thead className="bg-[#0c1b2e] text-white">
              <tr>
                {[
                  "No.",
                  "Equipment",
                  "Make",
                  "Capacity / reach",
                  "Year / status",
                  "BOC approved",
                ].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="px-4 py-3 text-[10px] font-bold tracking-widest uppercase"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {fleet.map((unit) => (
                <tr
                  key={unit.number}
                  className="border-t border-[#e4e1d9] odd:bg-[#FAF8FD]"
                >
                  <th
                    scope="row"
                    className="px-4 py-3 font-semibold text-[#0b2553]"
                  >
                    {unit.number}
                  </th>
                  <td className="px-4 py-3 text-[#20314a]">{unit.category}</td>
                  <td className="px-4 py-3 text-[#20314a]">{unit.make}</td>
                  <td className="px-4 py-3 text-[#20314a]">
                    {unit.capacity}
                  </td>
                  <td className="px-4 py-3 text-[#20314a]">{unit.year}</td>
                  <td className="px-4 py-3 font-semibold text-[#0b2553]">
                    Yes
                  </td>
                </tr>
              ))}
            </tbody>
            </table>
          </div>
        </Card>
        <p className="mt-4 text-xs leading-5 text-[#62645f]">
          The register lists six concrete pumps, 16 Mercedes-Benz mixer trucks
          of 10 m³ capacity, and two water tankers.
        </p>
      </div>
    </section>
  );
}
