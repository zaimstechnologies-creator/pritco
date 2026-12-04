import Image from "next/image";
import profile06 from "@/components/assets/images/profile/profile-06.jpg";
import batchPlant from "@/components/assets/images/projects/batch-plant-overview.jpg";
import batchPlantClose from "@/components/assets/images/projects/batch-plant-close.jpg";
import { ChapterOpener, type Fact } from "@/components/chapter/ChapterOpener";
import { PageMotion } from "@/components/chapter/PageMotion";
import { SectionHead, Stamp } from "@/components/chapter/parts";
import { RouteRun } from "@/components/chapter/RouteRun";

export const metadata = {
  title: "Operations | PRITCO",
  description:
    "PRITCO's own concrete batch plant in the Basrah project corridor, Iraq, 2.9 km from site, and its register of 24 BOC-approved concrete pumps, mixer trucks and water tankers.",
};

const facts: Fact[] = [
  { value: "2.9 km", label: "Batch plant to project site", count: true },
  { value: "24", label: "Fleet units, all BOC approved", count: true },
  { value: "16", label: "Mercedes-Benz mixer trucks", count: true },
  { value: "62 m", label: "Longest pump boom reach", count: true },
];

const plantFacts = [
  ["Production control", "ELKON plant with PLC/SCADA control and real-time weighing of aggregates, cement, water and admixtures"],
  ["Quality control", "On-site laboratory, fresh concrete checks, and strength-age testing documentation"],
  ["On site", "Material storage, conveyors, maintenance warehouse, administration and HSE facilities"],
  ["Delivery fleet", "PRITCO mixer trucks, concrete pumps and water tankers, listed in the fleet register below"],
] as const;

type Row = readonly [string, string, string, string];

/** Each row: make, size, year or status, and number of units. */
const pumps: readonly Row[] = [
  ["SANY", "62 m", "Temporary inspection", "1"],
  ["Putzmeister", "42 m", "2012", "1"],
  ["Putzmeister", "36 m", "2006", "1"],
  ["SCHWING", "34 m", "2014", "1"],
  ["Putzmeister", "34 m", "2011", "1"],
  ["Putzmeister", "34 m", "Temporary inspection", "1"],
];

const mixers: readonly Row[] = (
  [["2019", "3"], ["2018", "1"], ["2013", "2"], ["2012", "1"], ["2010", "3"], ["2009", "1"], ["2008", "1"], ["2007", "1"], ["2006", "2"], ["2005", "1"]] as const
).map(([year, units]) => ["Mercedes-Benz", "10 m³", year, units] as const);

const tankers: readonly Row[] = [
  ["Mercedes-Benz", "21.5 tonnes", "2017", "1"],
  ["MAN", "20 tonnes", "2012", "1"],
];

const totals = [
  ["24", "Total listed units"],
  ["6", "Concrete pumps"],
  ["16", "Mixer trucks"],
  ["2", "Water tankers"],
] as const;

function FleetTable({
  id,
  title,
  measure,
  yearLabel,
  rows,
  note,
}: {
  id: string;
  title: string;
  measure: string;
  yearLabel: string;
  rows: readonly Row[];
  note?: string;
}) {
  const units = rows.reduce((sum, row) => sum + Number(row[3]), 0);
  return (
    <div className="sheet overflow-hidden">
      <div className="flex items-baseline justify-between gap-4 border-b border-primary/12 px-6 py-5">
        <h3 id={id} className="type-row text-[1.4rem] text-primary">
          {title}
        </h3>
        <p className="field-label text-muted-foreground tabular-nums">{units} units</p>
      </div>
      {note && <p className="border-b border-primary/10 px-6 py-4 text-[15px] leading-6 text-muted-foreground">{note}</p>}
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-labelledby={id}>
        <table className="w-full min-w-lg border-collapse text-left text-[15px]">
          <thead>
            <tr className="field-label text-muted-foreground">
              {["Make", measure, yearLabel, "Units", "BOC approved"].map((heading) => (
                <th key={heading} scope="col" className="px-6 py-3 font-medium">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([make, size, year, count]) => (
              <tr key={`${make}-${size}-${year}`} className="border-t border-primary/10">
                <th scope="row" className="px-6 py-3 font-semibold whitespace-nowrap text-primary">
                  {make}
                </th>
                <td className="px-6 py-3 text-foreground">{size}</td>
                <td className="px-6 py-3 text-foreground tabular-nums">{year}</td>
                <td className="px-6 py-3 text-foreground tabular-nums">{count}</td>
                <td className="px-6 py-2.5">
                  <Stamp>Yes</Stamp>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function OperationsPage() {
  return (
    <main className="paper-grid text-primary">
      <PageMotion />
      <ChapterOpener
        title="Batching plant and mixer fleet in Iraq."
        lead="PRITCO runs its own concrete batch plant in the Basrah project corridor, with delivery by its own mixer trucks, concrete pumps and water tankers."
        image={profile06}
        imageAlt="Concrete batching plant with cement silos, aggregate bays and PRITCO mixer trucks"
        caption="Illustrative visual of the Basrah operation; not a photograph of PRITCO's plant."
        links={[
          { label: "Plant to site", href: "#concrete" },
          { label: "The plant", href: "#plant" },
          { label: "Fleet register", href: "#fleet" },
        ]}
        facts={facts}
      />

      <RouteRun />

      {/* The plant */}
      <section id="plant" aria-labelledby="plant-heading" className="scroll-mt-24 py-24 sm:py-32">
        <div className="container-page">
          <SectionHead id="plant-heading" align="center" title="Production, testing and dispatch from one base.">
            <p>
              Production, quality checks and dispatch run from the same base,
              with maintenance and site support on site. Testing records form
              part of the delivery documentation.
            </p>
          </SectionHead>
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            <figure className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-primary">
              <Image src={batchPlant} alt="ELKON batch plant in the Basrah project corridor in Iraq" fill placeholder="blur" quality={90} sizes="(max-width: 639px) 100vw, 50vw" className="object-cover" />
            </figure>
            <figure className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-primary">
              <Image src={batchPlantClose} alt="Close view of the batch plant structure and silos" fill placeholder="blur" sizes="(max-width: 639px) 100vw, 50vw" className="object-cover" />
            </figure>
          </div>
          <dl data-file="children" className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {plantFacts.map(([label, value]) => (
              <div key={label} className="sheet border-t-2 border-secondary p-6">
                <dt className="text-[15px] font-semibold text-primary">{label}</dt>
                <dd className="mt-2 text-[15px] leading-[1.6] text-muted-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Fleet register */}
      <section id="fleet" aria-labelledby="fleet-heading" className="scroll-mt-24 border-t border-primary/12 bg-white/70 py-24 sm:py-32">
        <div className="container-page">
          <SectionHead id="fleet-heading" title="Fleet register.">
            <p>
              PRITCO&apos;s fleet register lists 24 units. Every unit on the
              register is recorded as BOC Approved.
            </p>
          </SectionHead>

          <dl className="mt-14 grid grid-cols-2 border-t border-primary/15 lg:grid-cols-4">
            {totals.map(([value, label], i) => (
              <div key={label} className={`flex flex-col border-b border-primary/15 py-7 ${i % 2 ? "border-l pl-6" : "pr-6"} ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}>
                <dt className="field-label order-2 mt-2 text-muted-foreground">{label}</dt>
                <dd className={`type-figure order-1 ${i === 0 ? "text-secondary" : "text-primary"}`} data-tally={value}>
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 grid gap-6 xl:grid-cols-2">
            <div className="grid content-start gap-6">
              <FleetTable id="pumps" title="Concrete pumps" measure="Boom reach" yearLabel="Year or status" rows={pumps} />
              <FleetTable id="tankers" title="Water tankers" measure="Capacity" yearLabel="Year" rows={tankers} />
            </div>
            <FleetTable
              id="mixers"
              title="Mixer trucks"
              measure="Capacity"
              yearLabel="Model year"
              rows={mixers}
              note="All 16 mixer trucks are Mercedes-Benz units of 10 m³ capacity. Model years run from 2005 to 2019."
            />
          </div>

          <p className="mt-12 max-w-3xl text-[17px] leading-[1.65] text-foreground">
            With the batch plant, the fleet covers the full concrete operation in
            the Basrah area: production at the plant, pumping up to a 62 m boom
            reach, transport in 10 m³ mixers, and water tankers in support.
          </p>
        </div>
      </section>
    </main>
  );
}
