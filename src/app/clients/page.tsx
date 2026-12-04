import Image from "next/image";
import { HomeAnimations, MotionReveal } from "@/components/home/HomeAnimations";
import { Card } from "@/components/ui/card";
import profile03 from "@/components/assets/images/profile/profile-03.jpg";

export const metadata = {
  title: "Clients and Project Locations | PRITCO",
  description:
    "Companies and project locations listed in the PRITCO company profile across Iraq, Saudi Arabia and the United Arab Emirates.",
};

const clients = [
  {
    company: "Hyundai Engineering & Construction Co., Ltd. (Hyundai E&C)",
    location: "Karbala City, Iraq",
  },
  {
    company: "Hyundai Engineering Co., Ltd.",
    location: "Karbala City, Iraq",
  },
  {
    company: "GS Engineering & Construction Corp. (GS E&C)",
    location: "Karbala City, Iraq",
  },
  {
    company: "SK Engineering & Construction Co., Ltd. - SK ecoplant",
    location: "Karbala City, Iraq",
  },
  {
    company: "Branch of Hyundai Engineering & Construction Co., Ltd.",
    location: "Jafurah Gas Project, Saudi Arabia",
  },
  {
    company: "Samsung C&T Corporation",
    location: "Mirfa, Abu Dhabi, United Arab Emirates",
  },
  {
    company: "Trojan General Contracting LLC",
    location: "Al Dhafra, Abu Dhabi, United Arab Emirates",
  },
  {
    company: "Jereh Oil & Gas Engineering Corporation",
    location: "Buhasa and South East Project, Abu Dhabi",
  },
  {
    company: "China Petroleum Pipeline Engineering Company Limited (CPP)",
    location: "Al-Dhafra District, Habshan Zone, Abu Dhabi",
  },
  {
    company: "Teega Kapal International Sdn. Bhd.",
    location: "Purchase order dated 04/04/2024 - pipe supply (Appendix B)",
  },
] as const;

const projectRegions = [
  {
    title: "Iraq",
    text: "Hyundai E&C, Hyundai Engineering, GS E&C and SK E&C in Karbala City, including the Karbala Refinery Project through HDGSK JV. PRITCO’s own batch plant and fleet operate in the Basrah area.",
  },
  {
    title: "Saudi Arabia",
    text: "Hyundai E&C branch on the Jafurah gas development, including the Jafurah Utilities, Sulfur and Interconnecting Systems Package-3 order in the appendix.",
  },
  {
    title: "United Arab Emirates",
    text: "Samsung C&T in Mirfa, Trojan General Contracting in Al Dhafra, Jereh Oil & Gas in Buhasa and the South East Project, and China Petroleum Pipeline Engineering in Habshan and Al-Dhafra.",
  },
  {
    title: "Government",
    text: "Defence-related material supply for the Ministry of Defense, as described in the services section.",
  },
] as const;

export default function ClientsPage() {
  return (
    <HomeAnimations>
      <main className="paper-grid text-primary">
        <section className="relative isolate overflow-hidden bg-navy-deep text-white">
          <Image
            src={profile03}
            alt="Illustrative refinery photograph representing the types of projects listed in the company profile; not a PRITCO site"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-linear-to-r from-navy-deep/95 via-navy-deep/80 to-navy-deep/50" />
          <MotionReveal className="container-page relative section-y">
            <p className="type-eyebrow text-red-soft">
              CLIENTS
            </p>
            <h1 className="type-display mt-4 max-w-4xl">
              Clients and project locations.
            </h1>
            <p className="type-lead mt-5 max-w-3xl text-white/80">
              Four of these client relationships are evidenced by the purchase
              orders reproduced in the appendix: HDGSK JV in Karbala, Hyundai
              E&amp;C at Jafurah, Samsung C&amp;T in Abu Dhabi, and Teega Kapal
              International.
            </p>
          </MotionReveal>
        </section>

        <section className="section-y">
          <div className="container-page">
            <MotionReveal className="mb-7">
              <p className="type-eyebrow text-secondary">
                PROJECT LIST
              </p>
              <h2 className="type-h2 mt-3">
                Companies and locations listed in the profile.
              </h2>
            </MotionReveal>
            <Card className="surface ring-0 gap-0 p-0">
              <div className="hidden grid-cols-[1.3fr_1fr] bg-navy-deep px-5 py-4 text-[10px] font-bold tracking-[.12em] text-white uppercase sm:grid">
                <span>Company name</span>
                <span>Location / project</span>
              </div>
              {clients.map(({ company, location }) => (
                <div
                  key={company}
                  className="grid gap-1 border-t border-border px-5 py-4 first:border-t-0 sm:grid-cols-[1.3fr_1fr] sm:gap-4 sm:py-5"
                >
                  <p className="text-[15px] leading-7 font-semibold text-primary">
                    {company}
                  </p>
                  <p className="text-[13px] leading-6 text-muted-foreground">
                    {location}
                  </p>
                </div>
              ))}
            </Card>
            <p className="mt-4 text-xs leading-5 text-muted-foreground">
              The refinery image is illustrative; it is not a PRITCO site.
            </p>
          </div>
        </section>

        <section className="paper-grid section-y">
          <div className="container-page">
            <MotionReveal>
              <p className="type-eyebrow text-secondary">
                WHERE THE WORK IS
              </p>
              <h2 className="type-h2 mt-3">
                Projects across the region.
              </h2>
            </MotionReveal>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {projectRegions.map(({ title, text }) => (
                <Card
                  role="article"
                  key={title}
                  className="surface ring-0 gap-0 p-5 sm:p-7"
                >
                  <h3 className="type-h3 text-primary">
                    {title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-7 text-foreground">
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
