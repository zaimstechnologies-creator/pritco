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
      <main className="paper-grid text-primary">
        <section className="bg-navy-deep text-white section-y">
          <MotionReveal className="container-page">
            <p className="type-eyebrow text-red-soft">
              CONTACT AND OFFICES
            </p>
            <h1 className="type-display mt-4 max-w-4xl">
              Head office: Dubai, United Arab Emirates.
            </h1>
            <p className="type-lead mt-5 max-w-3xl text-white/80">
              For material supply, concrete and fleet requirements in Iraq,
              construction and supply projects, manpower, transport,
              procurement, automotive and rental, or defence-related supply,
              contact the head office.
            </p>
          </MotionReveal>
        </section>

        <section className="section-y">
          <div className="container-page grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:gap-12">
            <MotionReveal>
              <Card
                role="article"
                className="surface ring-0 gap-0 p-6 sm:p-8"
              >
                <p className="type-eyebrow text-secondary">
                  HEAD OFFICE
                </p>
                <h2 className="type-h3 mt-3 text-primary sm:text-2xl">
                  Dubai, United Arab Emirates
                </h2>
                <div className="mt-6 space-y-5 border-t border-border pt-5">
                  <p className="flex items-start gap-3 text-[15px] leading-7 text-foreground">
                    <MapPin
                      className="mt-0.5 size-5 shrink-0 text-secondary"
                      aria-hidden="true"
                    />
                    <span>
                      Office AF11, First Floor, Block 1-A - Samari Retail - Ras
                      Al Khor Industrial Area 3 - Dubai, United Arab Emirates
                    </span>
                  </p>
                  <a
                    className="flex items-center gap-3 text-[15px] font-semibold text-primary transition-colors hover:text-secondary"
                    href="tel:+97142940020"
                  >
                    <Phone
                      className="size-5 shrink-0 text-secondary"
                      aria-hidden="true"
                    />
                    +971 4 294 0020
                  </a>
                  <a
                    className="flex items-center gap-3 text-[15px] font-semibold text-primary transition-colors hover:text-secondary"
                    href="mailto:Info@pgtae.com"
                  >
                    <Mail
                      className="size-5 shrink-0 text-secondary"
                      aria-hidden="true"
                    />
                    Info@pgtae.com
                  </a>
                  <a
                    className="flex items-center gap-3 text-[15px] font-semibold text-primary transition-colors hover:text-secondary"
                    href="https://www.pgtae.com"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ArrowUpRight
                      className="size-5 shrink-0 text-secondary"
                      aria-hidden="true"
                    />
                    www.pgtae.com
                  </a>
                </div>
                <div className="mt-7 border-t border-border pt-5">
                  <a
                    href="mailto:Info@pgtae.com?subject=Quotation%20request"
                    className="btn btn-primary"
                  >
                    Email head office <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </Card>
            </MotionReveal>

            <MotionReveal className="space-y-5">
              <Card
                role="article"
                className="surface ring-0 gap-0 p-6 sm:p-7"
              >
                <h2 className="type-h3 text-primary">
                  Company identification
                </h2>
                <dl className="mt-4 divide-y divide-border border-y border-border">
                  {companyDetails.map(([label, value]) => (
                    <div
                      key={label}
                      className="grid gap-1 py-3 sm:grid-cols-[120px_1fr] sm:gap-4"
                    >
                      <dt className="text-[13px] font-semibold text-primary">
                        {label}
                      </dt>
                      <dd className="text-[13px] leading-6 text-foreground">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-[13px] leading-6 text-muted-foreground">
                  Trusted Globally. Building the Future with Excellence. Since
                  2010.
                </p>
              </Card>

              <Card
                role="article"
                className="surface ring-0 gap-0 p-6 sm:p-7"
              >
                <h2 className="type-h3 text-primary">
                  Other contacts
                </h2>
                <div className="mt-4 space-y-2 text-[13px] leading-6 text-foreground">
                  <p>
                    <a
                      href="mailto:info@pritcoglobal.com"
                      className="font-semibold text-primary hover:text-secondary"
                    >
                      info@pritcoglobal.com
                    </a>
                  </p>
                  <p>
                    <a
                      href="https://www.pritcoglobal.com"
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-primary hover:text-secondary"
                    >
                      www.pritcoglobal.com
                    </a>
                  </p>
                  <p>
                    <a
                      href="tel:+905528548384"
                      className="font-semibold text-primary hover:text-secondary"
                    >
                      +90 552 854 83 84
                    </a>
                  </p>
                </div>
              </Card>
            </MotionReveal>
          </div>
        </section>

        <section className="paper-grid section-y">
          <div className="container-page grid gap-8 lg:grid-cols-2 lg:gap-14">
            <MotionReveal>
              <p className="type-eyebrow text-secondary">
                OTHER LOCATIONS
              </p>
              <h2 className="type-h2 mt-3">
                Enquiries for other locations go to Dubai.
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-muted-foreground">
                PRITCO also works in Turkey, Iraq, Saudi Arabia, China, Japan,
                Korea, Canada and Pakistan. Project work is currently
                concentrated in Iraq (Karbala and Basrah), Saudi Arabia
                (Jafurah) and Abu Dhabi, as listed in the clients section.
              </p>
              <Link
                href="/clients"
                className="link-arrow mt-5"
              >
                View clients and project locations
                <ArrowUpRight className="size-4" />
              </Link>
            </MotionReveal>
            <MotionReveal>
              <p className="type-eyebrow text-secondary">
                OTHER LOCATIONS PRITCO WORKS IN
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {workLocations.map((location) => (
                  <li
                    key={location}
                    className="surface ring-0 px-3 py-3 text-center text-[13px] font-semibold text-foreground"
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
