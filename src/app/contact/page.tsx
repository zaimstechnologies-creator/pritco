import { ArrowUpRight } from "lucide-react";
import profile02 from "@/components/assets/images/profile/profile-02.jpg";
import { ChapterOpener } from "@/components/chapter/ChapterOpener";
import { ContactBoard } from "@/components/chapter/ContactBoard";
import { PageMotion } from "@/components/chapter/PageMotion";
import { SectionHead } from "@/components/chapter/parts";

export const metadata = {
  title: "Contact and Offices | PRITCO",
  description:
    "Contact PRITCO's Dubai head office for material supply, concrete and fleet requirements, construction, manpower, transport, procurement, automotive, rental and defence-related supply.",
};

const identification = [
  ["Full name", "PRITCO (Prioritize General Trading & Contracting)"],
  ["Trading name (UAE)", "Prioritize General Trading LLC"],
  ["Tagline", "Trusted Globally. Building the Future with Excellence. Since 2010."],
  ["Dubai licence", "No. 725054, Dubai Economy and Tourism"],
  ["VAT TRN", "100290256500003"],
] as const;

const otherContacts = [
  { label: "info@pritcoglobal.com", href: "mailto:info@pritcoglobal.com" },
  { label: "www.pritcoglobal.com", href: "https://www.pritcoglobal.com", external: true },
  { label: "+90 552 854 83 84", href: "tel:+905528548384" },
] as const;

const locations = ["Turkey", "Iraq", "Saudi Arabia", "China", "Japan", "Korea", "Canada", "Pakistan"] as const;

export default function ContactPage() {
  return (
    <main className="paper-grid text-primary">
      <PageMotion />
      <ChapterOpener
        title="Head office: Dubai, United Arab Emirates."
        lead="For material supply, concrete and fleet requirements in Iraq, construction and supply projects, manpower, transport, procurement, automotive and rental, or defence-related supply, contact the head office."
        image={profile02}
        imageAlt="Dubai Marina at night, seen from above"
        caption="Dubai Marina at night. PRITCO's head office is in Dubai, at Ras Al Khor Industrial Area 3."
        links={[
          { label: "Head office", href: "#head-office" },
          { label: "Company identification", href: "#identification" },
          { label: "Other locations", href: "#locations" },
        ]}
      />

      <ContactBoard />

      {/* Identification and other contacts */}
      <section id="identification" aria-labelledby="id-heading" className="scroll-mt-24 border-t border-primary/12 bg-white/70 py-24 sm:py-32">
        <div className="container-page">
          <SectionHead id="id-heading" title="Company identification." />
          <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-12">
            <dl data-file="children" className="col-span-12 border-t border-primary/15 lg:col-span-8">
              {identification.map(([label, value]) => (
                <div key={label} className="grid gap-1 border-b border-primary/15 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="field-label pt-0.5 text-muted-foreground">{label}</dt>
                  <dd className="text-[17px] leading-[1.6] text-primary">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="col-span-12 lg:col-span-4">
              <h3 className="text-[15px] font-semibold text-primary">Other contacts</h3>
              <ul className="mt-3 border-t border-primary/15">
                {otherContacts.map((contact) => {
                  const external = "external" in contact && contact.external;
                  return (
                    <li key={contact.label} className="border-b border-primary/15">
                      <a
                        href={contact.href}
                        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                        className="group flex min-h-12 items-center text-[16px] font-semibold text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary"
                      >
                        <span className="roll">
                          <span>{contact.label}</span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Other locations */}
      <section id="locations" aria-labelledby="locations-heading" className="scroll-mt-24 bg-navy-deep py-24 text-white sm:py-32">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHead id="locations-heading" tone="navy" title="Enquiries for other locations go to Dubai.">
                <p>
                  Project work is currently concentrated in Iraq (Karbala and
                  Basrah), Saudi Arabia (Jafurah) and Abu Dhabi.
                </p>
              </SectionHead>
              <a href="mailto:Info@pgtae.com" className="btn btn-primary mt-10 rounded-[4px]">
                Email the head office
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <div>
              <h3 className="text-[15px] font-semibold text-white/70">PRITCO also works in</h3>
              <ul data-file="children" className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
                {locations.map((location) => (
                  <li
                    key={location}
                    className="flex min-h-16 items-center justify-center rounded-[4px] bg-white/[0.06] px-4 text-center text-[17px] font-semibold ring-1 ring-white/12 transition-colors duration-300 hover:bg-secondary hover:ring-secondary"
                  >
                    {location}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
