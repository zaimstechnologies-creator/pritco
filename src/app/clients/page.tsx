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
      <main className="paper-grid bg-[#FAF8FD] text-[#122033]">
        <section className="relative isolate overflow-hidden bg-[#09182b] text-white">
          <Image
            src={profile03}
            alt="Illustrative refinery photograph representing the types of projects listed in the company profile; not a PRITCO site"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#09182b]/95 via-[#09182b]/80 to-[#09182b]/50" />
          <MotionReveal className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <p className="text-[11px] font-semibold tracking-[.16em] text-[#ffb4a9]">
              CLIENTS
            </p>
            <h1 className="mt-4 max-w-4xl font-(family-name:--font-radio-canada) text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.02] font-semibold tracking-[-.05em]">
              Clients and project locations.
            </h1>
            <p className="mt-5 max-w-3xl text-[16px] leading-7 text-white/80 sm:text-[17px]">
              Four of these client relationships are evidenced by the purchase
              orders reproduced in the appendix: HDGSK JV in Karbala, Hyundai
              E&amp;C at Jafurah, Samsung C&amp;T in Abu Dhabi, and Teega Kapal
              International.
            </p>
          </MotionReveal>
        </section>

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <MotionReveal className="mb-7">
              <p className="text-[11px] font-bold tracking-[.18em] text-[#b32f2b]">
                PROJECT LIST
              </p>
              <h2 className="mt-3 font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3rem)] leading-tight font-semibold tracking-[-.04em]">
                Companies and locations listed in the profile.
              </h2>
            </MotionReveal>
            <Card className="gap-0 rounded-none border border-[#d6d2c8] bg-[#f3f1f4] p-0">
              <div className="hidden grid-cols-[1.3fr_1fr] bg-[#0c1b2e] px-5 py-4 text-[10px] font-bold tracking-[.12em] text-white uppercase sm:grid">
                <span>Company name</span>
                <span>Location / project</span>
              </div>
              {clients.map(({ company, location }) => (
                <div
                  key={company}
                  className="grid gap-1 border-t border-[#e4e1d9] px-5 py-4 first:border-t-0 sm:grid-cols-[1.3fr_1fr] sm:gap-4 sm:py-5"
                >
                  <p className="text-[14px] leading-6 font-semibold text-[#243552]">
                    {company}
                  </p>
                  <p className="text-[13px] leading-6 text-[#62645f]">
                    {location}
                  </p>
                </div>
              ))}
            </Card>
            <p className="mt-4 text-xs leading-5 text-[#62645f]">
              The refinery image is illustrative; it is not a PRITCO site.
            </p>
          </div>
        </section>

        <section className="paper-grid border-t border-[#d6d2c8] bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <MotionReveal>
              <p className="text-[11px] font-bold tracking-[.18em] text-[#b32f2b]">
                WHERE THE WORK IS
              </p>
              <h2 className="mt-3 font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3rem)] leading-tight font-semibold tracking-[-.04em]">
                Projects across the region.
              </h2>
            </MotionReveal>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {projectRegions.map(({ title, text }) => (
                <Card
                  role="article"
                  key={title}
                  className="gap-0 rounded-none border border-[#d6d2c8] bg-[#f3f1f4] p-5 sm:p-7"
                >
                  <h3 className="font-(family-name:--font-radio-canada) text-xl font-semibold text-[#0b2553]">
                    {title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-6 text-[#20314a]">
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
