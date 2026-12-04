import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import profile03 from "@/components/assets/images/profile/profile-03.jpg";
import { ChapterOpener, type Fact } from "@/components/chapter/ChapterOpener";
import { PageMotion } from "@/components/chapter/PageMotion";
import { SectionHead, Stamp } from "@/components/chapter/parts";
import { SupplyRoute } from "@/components/chapter/SupplyRoute";
import { clientLogos } from "@/components/home/clientLogos";

export const metadata = {
  title: "Clients and Project Locations | PRITCO",
  description:
    "Companies and project locations PRITCO has worked for in Iraq, Saudi Arabia and the United Arab Emirates, with the purchase orders that evidence them.",
};

const facts: Fact[] = [
  { value: "10", label: "Clients listed", count: true },
  { value: "3", label: "Countries of project work", count: true },
  { value: "4", label: "Relationships evidenced by orders", count: true },
  { value: "14", label: "Client logos", count: true },
];

export default function ClientsPage() {
  return (
    <main className="paper-grid text-primary">
      <PageMotion />
      <ChapterOpener
        title="Clients and project locations."
        lead="Four of these client relationships are evidenced by purchase orders: HDGSK JV in Karbala, Hyundai E&C at Jafurah, Samsung C&T in Abu Dhabi, and Teega Kapal International."
        image={profile03}
        imageAlt="Oil refinery with process units, pipe racks and storage tanks"
        caption="A refinery of the kind found on the projects listed below. Illustrative photograph; not a PRITCO site."
        links={[
          { label: "Iraq", href: "#iraq" },
          { label: "Saudi Arabia", href: "#saudi-arabia" },
          { label: "United Arab Emirates", href: "#uae" },
          { label: "Client logos", href: "#logos" },
        ]}
        facts={facts}
      />

      <SupplyRoute />

      {/* Order evidence and government */}
      <section aria-labelledby="evidence-heading" className="py-24 sm:py-32">
        <div className="container-page">
          <SectionHead id="evidence-heading" align="center" title="A pipe order, and government supply." />
          <ul className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
            <li>
              <Link href="/documents#orders" className="group flex h-full flex-col rounded-[4px] bg-white p-7 shadow-[0_18px_40px_-30px_rgb(11_37_83/0.45)] ring-1 ring-primary/10 transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_28px_50px_-28px_rgb(11_37_83/0.55)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary sm:p-9">
                <span className="text-[14px] font-semibold text-secondary">Pipe supply</span>
                <span className="type-row mt-2 text-primary">Teega Kapal International Sdn. Bhd.</span>
                <span className="mt-3 text-[16px] leading-[1.6] text-muted-foreground">
                  Purchase order dated 04/04/2024 for A672 Gr.C65 pipe in sizes 18,
                  24 and 26, with test certificates on delivery.
                </span>
                <span className="mt-auto flex items-center justify-between gap-4 pt-8">
                  <Stamp>PO No. 2024-0404202400005</Stamp>
                  <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-primary transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </li>
            <li>
              <Link href="/services#defence-supply" className="group flex h-full flex-col rounded-[4px] bg-white p-7 shadow-[0_18px_40px_-30px_rgb(11_37_83/0.45)] ring-1 ring-primary/10 transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_28px_50px_-28px_rgb(11_37_83/0.55)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary sm:p-9">
                <span className="text-[14px] font-semibold text-secondary">Government</span>
                <span className="type-row mt-2 text-primary">Ministry of Defense</span>
                <span className="mt-3 text-[16px] leading-[1.6] text-muted-foreground">
                  Defence-related material supply: cameras, radar systems, C4ISR
                  equipment and drones.
                </span>
                <span className="mt-auto flex items-center justify-between gap-4 pt-8">
                  <span className="text-[15px] font-semibold text-primary">Defence supply</span>
                  <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-primary transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Client logos */}
      <section id="logos" aria-labelledby="logos-heading" className="scroll-mt-24 border-t border-primary/12 bg-white/70 py-24 sm:py-32">
        <div className="container-page">
          <SectionHead id="logos-heading" title="Client logos.">
            <p>
              Shown for identification only.
              The projects PRITCO has worked on are those listed above.
            </p>
          </SectionHead>
          <ul data-file="children" className="mt-14 grid grid-cols-2 border-t border-l border-primary/12 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-7">
            {clientLogos.map(([logo, name]) => (
              <li key={name} className="group flex h-32 items-center justify-center border-r border-b border-primary/12 bg-white px-6">
                <Image
                  src={logo}
                  alt={name}
                  width={262}
                  height={150}
                  sizes="180px"
                  className="h-auto max-h-14 w-full object-contain grayscale transition-[filter,scale] duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
              </li>
            ))}
          </ul>
          <p className="field-label mt-5 text-muted-foreground">
            Samsung Engineering is a different company from Samsung C&amp;T, which is listed above with its purchase order.
          </p>
        </div>
      </section>
    </main>
  );
}
