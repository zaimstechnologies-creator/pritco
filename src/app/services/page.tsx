import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import profile05 from "@/components/assets/images/profile/profile-05.jpg";
import profile08 from "@/components/assets/images/profile/profile-08.jpg";
import profile10 from "@/components/assets/images/profile/profile-10.jpg";
import profile11 from "@/components/assets/images/profile/profile-11.jpg";
import { ChapterOpener, type Fact } from "@/components/chapter/ChapterOpener";
import { PageMotion } from "@/components/chapter/PageMotion";
import { SectionHead, Stamp } from "@/components/chapter/parts";
import { ServiceRegister } from "@/components/chapter/ServiceRegister";
import { TankDrift } from "@/components/chapter/TankDrift";

export const metadata = {
  title: "Services | PRITCO",
  description:
    "PRITCO services: water and waste, manpower, oil and gas material supply, construction and civil engineering, engineering design, transport and logistics, automotive and rental, procurement, and defence-related material supply.",
};

const facts: Fact[] = [
  { value: "8", label: "Service lines", count: true },
  { value: "28", label: "Services listed", count: true },
  { value: "4", label: "Defence categories", count: true },
  { value: "3", label: "Countries of project work", count: true },
];

const defenceCategories = [
  { title: "Cameras", text: "Camera and surveillance equipment supplied for defence use." },
  { title: "Radars", text: "Radar systems and related equipment." },
  {
    title: "C4ISR",
    text: "Material for command, control, communications, computers, intelligence, surveillance and reconnaissance (C4ISR) requirements.",
  },
  { title: "Drones", text: "Drones and related equipment." },
] as const;

export default function ServicesPage() {
  return (
    <main className="paper-grid text-primary">
      <PageMotion />
      <ChapterOpener
        title="Services for energy and construction projects."
        lead="Trading, contracting and project support for oil and gas, construction and infrastructure clients, supplied against written contracts and purchase orders."
        image={profile08}
        imageAlt="Storage tank roof under assembly with a mobile crane, seen from above"
        caption="Storage tanks under construction. Illustrative photograph; not a PRITCO site."
        links={[
          { label: "Service lines", href: "#service-lines" },
          { label: "Material supply", href: "#material-supply" },
          { label: "Tank construction", href: "#project-gallery" },
          { label: "Defence supply", href: "#defence-supply" },
        ]}
        facts={facts}
      />

      {/* Terms of supply */}
      <section aria-labelledby="terms-heading" className="pt-24 sm:pt-32">
        <div className="container-page">
          <SectionHead id="terms-heading" title="Terms of supply.">
            <p>
              Supply and services are provided against written contracts and
              purchase orders, with a stated specification, a delivery point and
              date, inspection on arrival where the client requires it, and
              payment terms stated on the order.
            </p>
          </SectionHead>
        </div>
      </section>

      <ServiceRegister />

      {/* Material supply */}
      <section id="material-supply" aria-labelledby="supply-heading" className="scroll-mt-24 border-t border-primary/12 bg-white/70 py-24 sm:py-32">
        <div className="container-page">
          <SectionHead id="supply-heading" title="Oil and gas material supply.">
            <p>
              PRITCO&apos;s oil and gas work is material supply against purchase
              orders: pipes, valves, tools, safety equipment and electrical and
              mechanical components, delivered to the point named on the order
              with the documents the client requires.
            </p>
          </SectionHead>

          <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-12">
            {/* Order line, set like the purchase order itself */}
            <div className="col-span-12 lg:col-span-5">
              <div data-file className="sheet p-7 sm:p-9">
                <p className="field-label border-b border-primary/12 pb-4 text-muted-foreground">
                  As stated on the Teega Kapal pipe order
                </p>
                <dl className="divide-y divide-primary/10">
                  {[
                    ["Item", "Pipe, B36.10M, BE, A672 Gr.C65, CL.12, EFW"],
                    ["Sizes", "18, 24 and 26"],
                    ["Unit", "Metre"],
                    ["Terms", "Ship via sea, F.O.B. China, DDP"],
                  ].map(([term, value]) => (
                    <div key={term} className="grid grid-cols-[5rem_1fr] gap-4 py-3.5">
                      <dt className="field-label pt-0.5 text-muted-foreground">{term}</dt>
                      <dd className="text-[16px] leading-6 font-medium text-primary">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex justify-end">
                  <Stamp>Test certificates on delivery</Stamp>
                </div>
              </div>
              <p className="mt-8 text-[17px] leading-[1.65] text-foreground">
                Material is quoted and supplied against the specification on the
                client&apos;s order: grade, schedule and standard are stated on
                the order itself.
              </p>
              <Link
                href="/documents#orders"
                className="group mt-6 inline-flex min-h-11 items-center gap-2 text-[16px] font-semibold text-primary underline decoration-secondary decoration-1 underline-offset-4 hover:decoration-2"
              >
                View the purchase orders
                <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Two photographs, offset */}
            <div className="col-span-12 lg:col-span-7">
              <figure>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-primary">
                  <Image src={profile10} alt="Large-diameter steel pipes stacked in a storage yard" fill placeholder="blur" sizes="(max-width: 1023px) 100vw, 55vw" className="object-cover" />
                </div>
                <figcaption className="field-label mt-3 text-muted-foreground">
                  Pipe supply is evidenced by the HDGSK JV and Teega Kapal orders. Illustrative photograph; not a PRITCO yard.
                </figcaption>
              </figure>
              <figure className="mt-10 sm:ml-[18%]">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[4px] bg-primary">
                  <Image src={profile11} alt="Container ship loading at a port, seen from above" fill placeholder="blur" sizes="(max-width: 1023px) 100vw, 45vw" className="object-cover" />
                </div>
                <figcaption className="mt-4">
                  <span className="type-row block text-[1.35rem] text-primary">Port logistics</span>
                  <span className="mt-2 block text-[16px] leading-[1.6] text-foreground">
                    Orders move by sea where the order requires it. The Samsung C&amp;T
                    order was delivered to Musaffah Port, Abu Dhabi.
                  </span>
                  <span className="field-label mt-2 block text-muted-foreground">Illustrative photograph.</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <TankDrift />

      {/* Defence supply */}
      <section id="defence-supply" aria-labelledby="defence-heading" className="relative isolate scroll-mt-24 overflow-hidden bg-navy-deep py-24 text-white sm:py-32">
        <Image src={profile05} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-30" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-navy-deep via-navy-deep/92 to-navy-deep/60" />
        <div className="container-page">
          <SectionHead id="defence-heading" tone="navy" title="Defence-related material supply.">
            <p>
              PRITCO has worked with the Ministry of Defense on the supply of
              defence-related material. Defence orders are handled on the same
              basis as the rest of PRITCO&apos;s supply work: against a written
              requirement and specification, with delivery and documentation as
              agreed with the client.
            </p>
          </SectionHead>

          <div className="mt-16 grid grid-cols-12 gap-x-6">
            <dl data-file="children" className="col-span-12 grid border-t border-white/15 sm:grid-cols-2">
              {defenceCategories.map(({ title, text }, i) => (
                <div key={title} className={`border-b border-white/15 py-8 ${i % 2 ? "sm:pl-8" : "sm:border-r sm:pr-8"}`}>
                  <dt className="type-row">{title}</dt>
                  <dd className="mt-3 text-[16px] leading-[1.6] text-white/72">{text}</dd>
                </div>
              ))}
            </dl>
            <p className="field-label col-span-12 mt-8 text-white/65">
              Details of defence programmes, quantities and specifications are not
              published and are provided to authorised clients on request. The
              radar photograph is illustrative.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
