import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import profile04 from "@/components/assets/images/profile/profile-04.jpg";
import { ApprovalChain } from "@/components/chapter/ApprovalChain";
import { ChapterOpener, type Fact } from "@/components/chapter/ChapterOpener";
import { PageMotion } from "@/components/chapter/PageMotion";
import { SectionHead, Stamp } from "@/components/chapter/parts";

export const metadata = {
  title: "About PRITCO | Prioritize General Trading & Contracting",
  description:
    "PRITCO started as a trading operation in Dubai and carries out trading and contracting work for project clients in the UAE, Saudi Arabia and Iraq, against written purchase orders.",
};

const facts: Fact[] = [
  { value: "2010", label: "Established in Dubai" },
  { value: "24", label: "Fleet units, all BOC approved", count: true },
  { value: "4", label: "Purchase orders on record", count: true },
  { value: "725054", label: "Dubai licence number" },
];

const workLines = [
  {
    title: "Concrete and fleet",
    text: "PRITCO produces and delivers concrete from its own batch plant in the Basrah area and runs its own mixer trucks, concrete pumps and water tankers.",
    href: "/operations",
    link: "Operations",
  },
  {
    title: "Trading and supply",
    text: "The Dubai office handles trading, procurement and project supply.",
    href: "/services",
    link: "Services",
  },
  {
    title: "Defence supply",
    text: "Defence-related material is supplied as a separate line of work, for the Ministry of Defense.",
    href: "/services#defence-supply",
    link: "Defence supply",
  },
] as const;

const companyFacts = [
  ["Company", "PRITCO (Prioritize General Trading & Contracting), trading as Prioritize General Trading LLC in the UAE"],
  ["Established", "2010"],
  ["Head office", "Office AF11, First Floor, Block 1-A, Samari Retail, Ras Al Khor Industrial Area 3, Dubai, United Arab Emirates"],
  ["Dubai licence", "Licence No. 725054, issued by Dubai Economy and Tourism"],
  ["VAT registration", "TRN 100290256500003, effective 01/01/2018"],
  ["ICV certificate", "Certificate No. 142886, score 29.13%, issued 28.08.2025, valid until 11.06.2026"],
  ["Head office phone", "+971 4 294 0020"],
  ["Email", "Info@pgtae.com"],
] as const;

export default function AboutPage() {
  return (
    <main className="paper-grid text-primary">
      <PageMotion />
      <ChapterOpener
        title="Trading and contracting, order by order."
        lead="PRITCO started as a trading operation in Dubai. It now carries out trading and contracting work for project clients in the UAE, Saudi Arabia and Iraq."
        image={profile04}
        imageAlt="Materials warehouse with bundled steel pipe, valves and fittings under a PRITCO banner"
        caption="Illustrative visual; not a photograph of a PRITCO warehouse."
        links={[
          { label: "Who we are", href: "#who-we-are" },
          { label: "How an order is handled", href: "#order-process" },
          { label: "Chairman's message", href: "#chairman" },
          { label: "Company facts", href: "#company-facts" },
        ]}
        facts={facts}
      />

      {/* Who we are */}
      <section id="who-we-are" aria-labelledby="who-heading" className="scroll-mt-24 py-24 sm:py-32">
        <div className="container-page">
          <div>
            <h2 id="who-heading" data-split className="type-section text-primary">
              Who we are.
            </h2>
            <div className="mt-10 grid gap-10 border-t border-primary/12 pt-10 md:grid-cols-2">
              <p data-file className="text-[17px] leading-[1.65] text-foreground">
                Most of the work comes from large construction and energy
                projects: refinery and gas work in Iraq, the Jafurah gas
                development in Saudi Arabia, and power and industrial projects in
                Abu Dhabi. Supply has to match the specification in the purchase
                order and arrive on the agreed date.
              </p>
              <div>
                <p className="text-[15px] font-semibold text-primary">Paperwork with every supply</p>
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-4">
                  <li><Stamp className="text-[13px]">Delivery notes</Stamp></li>
                  <li><Stamp className="text-[13px]">Test certificates, where required</Stamp></li>
                  <li><Stamp className="text-[13px]">Tax invoice</Stamp></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Where the work is: an index of three lines of work */}
      <section aria-labelledby="lines-heading" className="pb-24 sm:pb-32">
        <div className="container-page">
          <SectionHead id="lines-heading" title="Three lines of work, one office in Dubai." />
          <ul className="mt-14 border-t border-primary/15">
            {workLines.map(({ title, text, href, link }) => (
              <li key={title} className="border-b border-primary/15">
                <Link
                  href={href}
                  className="group grid grid-cols-12 gap-x-6 gap-y-3 py-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary sm:py-10"
                >
                  <span className="type-row col-span-12 text-primary lg:col-span-5">
                    <span className="roll">
                      <span>{title}</span>
                    </span>
                  </span>
                  <span className="col-span-12 text-[16px] leading-7 text-muted-foreground lg:col-span-6">{text}</span>
                  <span className="col-span-12 flex items-start lg:col-span-1 lg:justify-end">
                    <span className="flex size-11 items-center justify-center rounded-full border border-primary/20 text-primary transition-[background-color,color,border-color,rotate] duration-500 group-hover:rotate-45 group-hover:border-secondary group-hover:bg-secondary group-hover:text-white">
                      <ArrowUpRight aria-hidden="true" className="size-5" />
                      <span className="sr-only">{link}</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ApprovalChain />

      {/* Chairman's message */}
      <section id="chairman" aria-labelledby="chairman-heading" className="scroll-mt-24 bg-navy-deep py-24 text-white sm:py-32">
        <div className="container-page">
          <h2 id="chairman-heading" data-split className="type-section">
            Chairman&apos;s message.
          </h2>
          <figure className="mt-12 max-w-4xl">
            <blockquote className="border-l-2 border-secondary pl-6 sm:pl-10">
              <p className="text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-[1.7] text-white/92">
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
            <figcaption className="mt-8 pl-6 sm:pl-10">
              <span>
                <span className="block text-[17px] font-semibold">Mr. Hassan</span>
                <span className="block text-[15px] text-white/65">Managing Director, Prioritize General Trading LLC</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* What PRITCO does not do */}
      <section aria-labelledby="scope-heading" className="py-24 sm:py-32">
        <div className="container-page">
          <SectionHead id="scope-heading" title="What PRITCO does not do.">
            <p>
              Services are added only when PRITCO has the people and the
              knowledge to carry them out. The services listed are the services
              PRITCO offers today. If a requirement falls outside them, PRITCO
              will say so at quotation stage rather than take the order.
            </p>
          </SectionHead>
        </div>
      </section>

      {/* Company facts: a ledger */}
      <section id="company-facts" aria-labelledby="facts-heading" className="scroll-mt-24 border-t border-primary/12 bg-white/70 py-24 sm:py-32">
        <div className="container-page grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <h2 id="facts-heading" data-split className="type-section text-primary">
              Company facts.
            </h2>
            <p className="mt-5 text-[15px] leading-6 text-muted-foreground">
              Licence, TRN and ICV details are taken from the certificates.
            </p>
            <Link
              href="/documents#certificates"
              className="group mt-5 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-primary underline decoration-secondary decoration-1 underline-offset-4 hover:decoration-2"
            >
              View the certificates
              <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <dl data-file="children" className="col-span-12 border-t border-primary/15 lg:col-span-8">
            {companyFacts.map(([label, value]) => (
              <div key={label} className="grid gap-1 border-b border-primary/15 py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
                <dt className="field-label pt-0.5 text-muted-foreground">{label}</dt>
                <dd className="text-[17px] leading-[1.6] text-primary">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
