import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { HomeAnimations, MotionReveal } from "@/components/home/HomeAnimations";
import { Card } from "@/components/ui/card";

export const metadata = {
  title: "Contact and Offices | PRITCO",
  description:
    "Contact PRITCO's Dubai head office for material supply, concrete and fleet requirements, construction, manpower, transport, procurement, automotive, rental and defence-related supply.",
};

const companyDetails = [
  ["Full name", "PRITCO - Prioritize General Trading & Contracting"],
  ["Trading name (UAE)", "Prioritize General Trading LLC"],
  ["Established", "2010"],
  ["Dubai licence", "No. 725054 - Dubai Economy and Tourism"],
  ["VAT TRN", "100290256500003"],
] as const;

const workLocations = [
  "Turkey",
  "Iraq",
  "Saudi Arabia",
  "China",
  "Japan",
  "Korea",
  "Canada",
  "Pakistan",
] as const;

export default function ContactPage() {
  return (
    <HomeAnimations>
      <main className="paper-grid bg-[#FAF8FD] text-[#122033]">
        <section className="bg-[#09182b] py-16 text-white sm:py-20 lg:py-24">
          <MotionReveal className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <p className="text-[11px] font-bold tracking-[.16em] text-[#ffb4a9]">
              CONTACT AND OFFICES
            </p>
            <h1 className="mt-4 max-w-4xl font-(family-name:--font-radio-canada) text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.02] font-semibold tracking-tighter">
              Head office: Dubai, United Arab Emirates.
            </h1>
            <p className="mt-5 max-w-3xl text-[16px] leading-7 text-white/80 sm:text-[17px]">
              For material supply, concrete and fleet requirements in Iraq,
              construction and supply projects, manpower, transport,
              procurement, automotive and rental, or defence-related supply,
              contact the head office.
            </p>
          </MotionReveal>
        </section>

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1.2fr_.8fr] lg:gap-12 lg:px-12">
            <MotionReveal>
              <Card
                role="article"
                className="gap-0 rounded-none border border-[#d6d2c8] bg-[#f3f1f4] p-6 sm:p-8"
              >
                <p className="text-[11px] font-bold tracking-[.18em] text-[#b32f2b]">
                  HEAD OFFICE
                </p>
                <h2 className="mt-3 font-(family-name:--font-radio-canada) text-2xl font-semibold sm:text-3xl">
                  Dubai, United Arab Emirates
                </h2>
                <div className="mt-6 space-y-5 border-t border-[#e4e1d9] pt-5">
                  <p className="flex items-start gap-3 text-[14px] leading-6 text-[#20314a]">
                    <MapPin
                      className="mt-0.5 size-5 shrink-0 text-[#cf342d]"
                      aria-hidden="true"
                    />
                    <span>
                      Office AF11, First Floor, Block 1-A - Samari Retail - Ras
                      Al Khor Industrial Area 3 - Dubai, United Arab Emirates
                    </span>
                  </p>
                  <a
                    className="flex items-center gap-3 text-[15px] font-semibold text-[#0b2553] transition-colors hover:text-[#b32f2b]"
                    href="tel:+97142940020"
                  >
                    <Phone
                      className="size-5 shrink-0 text-[#cf342d]"
                      aria-hidden="true"
                    />
                    +971 4 294 0020
                  </a>
                  <a
                    className="flex items-center gap-3 text-[15px] font-semibold text-[#0b2553] transition-colors hover:text-[#b32f2b]"
                    href="mailto:Info@pgtae.com"
                  >
                    <Mail
                      className="size-5 shrink-0 text-[#cf342d]"
                      aria-hidden="true"
                    />
                    Info@pgtae.com
                  </a>
                  <a
                    className="flex items-center gap-3 text-[14px] font-semibold text-[#0b2553] transition-colors hover:text-[#b32f2b]"
                    href="https://www.pgtae.com"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ArrowUpRight
                      className="size-5 shrink-0 text-[#cf342d]"
                      aria-hidden="true"
                    />
                    www.pgtae.com
                  </a>
                </div>
                <div className="mt-7 border-t border-[#e4e1d9] pt-5">
                  <p className="text-[12px] leading-6 text-[#62645f]">
                    For a priced quotation, please include the specification,
                    quantity, delivery location and required date.
                  </p>
                  <a
                    href="mailto:Info@pgtae.com?subject=Quotation%20request"
                    className="mt-4 inline-flex min-h-12 items-center gap-3 bg-[#cf342d] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#b32f2b]"
                  >
                    Email head office <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </Card>
            </MotionReveal>

            <MotionReveal className="space-y-5">
              <Card
                role="article"
                className="gap-0 rounded-none border border-[#d6d2c8] bg-[#f3f1f4] p-6 sm:p-7"
              >
                <h2 className="font-(family-name:--font-radio-canada) text-xl font-semibold text-[#0b2553]">
                  Company identification
                </h2>
                <dl className="mt-4 divide-y divide-[#e4e1d9] border-y border-[#e4e1d9]">
                  {companyDetails.map(([label, value]) => (
                    <div
                      key={label}
                      className="grid gap-1 py-3 sm:grid-cols-[120px_1fr] sm:gap-4"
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
                <p className="mt-4 text-[12px] leading-6 text-[#62645f]">
                  Trusted Globally. Building the Future with Excellence. Since
                  2010.
                </p>
              </Card>

              <Card
                role="article"
                className="gap-0 rounded-none border border-[#d6d2c8] bg-[#f3f1f4] p-6 sm:p-7"
              >
                <h2 className="font-(family-name:--font-radio-canada) text-xl font-semibold text-[#0b2553]">
                  Other contacts
                </h2>
                <div className="mt-4 space-y-2 text-[13px] leading-6 text-[#20314a]">
                  <p>
                    <a
                      href="mailto:info@pritcoglobal.com"
                      className="font-semibold text-[#0b2553] hover:text-[#b32f2b]"
                    >
                      info@pritcoglobal.com
                    </a>
                  </p>
                  <p>
                    <a
                      href="https://www.pritcoglobal.com"
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-[#0b2553] hover:text-[#b32f2b]"
                    >
                      www.pritcoglobal.com
                    </a>
                  </p>
                  <p>
                    <a
                      href="tel:+905528548384"
                      className="font-semibold text-[#0b2553] hover:text-[#b32f2b]"
                    >
                      +90 552 854 83 84
                    </a>
                  </p>
                </div>
              </Card>
            </MotionReveal>
          </div>
        </section>

        <section className="paper-grid border-t border-[#d6d2c8] bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-12">
            <MotionReveal>
              <p className="text-[11px] font-bold tracking-[.18em] text-[#b32f2b]">
                OTHER LOCATIONS
              </p>
              <h2 className="mt-3 font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,2.75rem)] leading-tight font-semibold tracking-[-.04em]">
                Enquiries for other locations go to Dubai.
              </h2>
              <p className="mt-4 text-[14px] leading-6 text-[#62645f]">
                PRITCO also works in Turkey, Iraq, Saudi Arabia, China, Japan,
                Korea, Canada and Pakistan. Project work is currently
                concentrated in Iraq (Karbala and Basrah), Saudi Arabia
                (Jafurah) and Abu Dhabi, as listed in the clients section.
              </p>
              <Link
                href="/clients"
                className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-[#0b2553] underline decoration-[#cf342d] underline-offset-4 transition-colors hover:text-[#b32f2b]"
              >
                View clients and project locations
                <ArrowUpRight className="size-4" />
              </Link>
            </MotionReveal>
            <MotionReveal>
              <p className="text-[11px] font-bold tracking-[.18em] text-[#b32f2b]">
                OTHER LOCATIONS PRITCO WORKS IN
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {workLocations.map((location) => (
                  <li
                    key={location}
                    className="border border-[#d6d2c8] bg-[#FAF8FD] px-3 py-3 text-center text-[12px] font-semibold text-[#20314a]"
                  >
                    {location}
                  </li>
                ))}
              </ul>
            </MotionReveal>
          </div>
        </section>
      </main>
    </HomeAnimations>
  );
}
