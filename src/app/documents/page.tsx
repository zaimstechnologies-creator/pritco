import Image from "next/image";
import { HomeAnimations, MotionReveal } from "@/components/home/HomeAnimations";
import { Card } from "@/components/ui/card";
import profile11 from "@/components/assets/images/profile/profile-11.jpg";

export const metadata = {
  title: "Orders and Certificates | PRITCO",
  description:
    "Summaries of the purchase orders and registration certificates reproduced in the PRITCO company profile.",
};

const orders = [
  {
    appendix: "A",
    title: "HDGSK JV - Karbala Refinery Project (KRP), Iraq",
    details: [
      "Item: Temporary Pipes 18″ & 24″.",
      "Vendor: Prioritize General Trading LLC.",
      "The order requires visual receiving inspection on arrival at the HDGSK JV job site, acceptance or rejection following that inspection, and submission of the original invoice.",
    ],
  },
  {
    appendix: "B",
    title: "Teega Kapal International Sdn. Bhd.",
    details: [
      "PO No. 2024-0404202400005, dated 04/04/2024.",
      "Pipe, B36.10M, BE, A672 Gr.C65, CL.12, EFW - size 18, SHC 1: S-20; size 24, SHC 1: S-STD; size 26, SHC 1: S-XS. Unit: metre.",
      "Ship via sea, F.O.B. China, shipping terms DDP. Test certificates for the pipes must be provided on delivery.",
    ],
  },
  {
    appendix: "C",
    title: "Samsung C&T - Purchasing Order No. 0200",
    details: [
      "UAE Lightning [HVDC Transmission] Project. Order dated October 2022.",
      "Items: 2 m × 2 m portable steel fence, 1 5/8″ pipe, green; chain link fence panel clamps / kennel clamps 1-5/8″ × 1-5/8″; fence concrete foundation 350 mm × 300 mm × 200 mm; material packing.",
      "Steel fence, concrete blocks and steel clamps delivered to Musaffah Port, Abu Dhabi, packed as instructed by the client’s logistics team.",
    ],
  },
  {
    appendix: "D-F",
    title: "Hyundai E&C - PO No. SACE-GEN-CAMP-0091",
    details: [
      "Branch of Hyundai Engineering & Construction Co., Ltd., Al Khobar, Saudi Arabia. PO date: 31-Dec-2023.",
      "Project: Jafurah Utilities, Sulfur and Interconnecting Systems (Pkg-3). Goods: amplifier with horn speaker.",
      "Scope: mixer amplifier, SAST, 1000W, quantity 1; horn speaker, 150W, quantity 4; plus delivery charge. Prices as per PRITCO quotation ref. QT-202300515, dated 16 December 2023.",
      "Delivery DAP to Jafurah Site Package-3 within 25 days of the purchase order or as per client schedule. Payment 100% within 30 days against tax e-invoice and counter-signed delivery / dispatch note.",
    ],
  },
] as const;

const appendices = [
  ["A", "HDGSK JV purchase order - Karbala Refinery Project (KRP), Iraq - Temporary Pipes 18″ & 24″"],
  ["B", "Teega Kapal International Sdn. Bhd. purchase order No. 2024-0404202400005, dated 04/04/2024 - pipe supply"],
  ["C", "Samsung C&T purchasing order No. 0200, October 2022 - UAE Lightning [HVDC Transmission] Project"],
  ["D", "Hyundai E&C purchase order No. SACE-GEN-CAMP-0091, dated 31-Dec-2023 - amplifier with horn speaker, Jafurah (Pkg-3)"],
  ["E", "Scope of supply for PO No. SACE-GEN-CAMP-0091"],
  ["F", "PRITCO quotation to Hyundai Engineering & Construction Co., Ltd., dated 16 December 2023"],
  ["G", "In-Country Value (ICV) Certificate No. 142886 - Prioritize General Trading L.L.C"],
  ["H", "VAT Registration Certificate - TRN 100290256500003"],
] as const;

const icvDetails = [
  ["Company", "PRIORITIZE GENERAL TRADING L.L.C"],
  ["Certificate No.", "142886"],
  ["ICV score", "29.13%"],
  ["Issue date", "28.08.2025"],
  ["Valid until", "11.06.2026"],
  ["Licence No.", "725054"],
  ["Company type", "SME in UAE"],
  ["Company based in", "Within UAE"],
  ["Company business", "Service Provider"],
  ["Financial year end date", "31.12.2024"],
  ["Certificate version", "ICV Version 3.0"],
] as const;

const vatDetails = [
  ["Legal name of entity", "PRIORITIZE GENERAL TRADING LLC"],
  ["Tax Registration Number (TRN)", "100290256500003"],
  ["Effective registration date", "01/01/2018"],
  ["Date of issue", "07/02/2024"],
  [
    "Registered address",
    "R1008-1, Ras Al Khor Industrial Third, Ras Al Khor, Dubai, 300526, Dubai",
  ],
  [
    "Branch / licence listed",
    "PRIORITIZE GENERAL TRADING L.L.C - Licence Number 725054, Dubai Economy and Tourism",
  ],
] as const;

function CertificateDetails({
  title,
  details,
}: {
  title: string;
  details: readonly (readonly [string, string])[];
}) {
  return (
    <Card
      role="article"
      className="gap-0 rounded-none border border-[#d6d2c8] bg-[#f3f1f4] p-5 sm:p-7"
    >
      <h3 className="font-(family-name:--font-radio-canada) text-xl font-semibold text-[#0b2553]">
        {title}
      </h3>
      <dl className="mt-4 divide-y divide-[#e4e1d9] border-y border-[#e4e1d9]">
        {details.map(([label, value]) => (
          <div
            key={label}
            className="grid gap-1 py-3 sm:grid-cols-[minmax(150px,.7fr)_1.3fr] sm:gap-4"
          >
            <dt className="text-[12px] font-semibold text-[#0b2553]">
              {label}
            </dt>
            <dd className="text-[13px] leading-6 text-[#20314a]">{value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}

export default function DocumentsPage() {
  return (
    <HomeAnimations>
      <main className="paper-grid bg-[#FAF8FD] text-[#122033]">
        <section className="relative isolate overflow-hidden bg-[#09182b] py-16 text-white sm:py-20 lg:py-24">
          <Image
            src={profile11}
            alt="Illustrative container ship loading at a port, representing sea freight in the company profile"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#09182b]/95 via-[#09182b]/85 to-[#09182b]/60" />
          <MotionReveal className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <p className="text-[11px] font-semibold tracking-[.16em] text-[#ffb4a9]">
              ORDERS / CERTIFICATES / APPENDIX A-H
            </p>
            <h1 className="mt-4 max-w-4xl font-(family-name:--font-radio-canada) text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.02] font-semibold tracking-tighter">
              Orders, certificates and company records.
            </h1>
            <p className="mt-5 max-w-3xl text-[16px] leading-7 text-white/80 sm:text-[17px]">
              Four purchase orders placed with Prioritize General Trading LLC
              are summarised here and reproduced in the company profile
              appendix. Prices in the profile copies are blurred, so no order
              values are stated.
            </p>
          </MotionReveal>
        </section>

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <MotionReveal>
              <p className="text-[11px] font-bold tracking-[.18em] text-[#b32f2b]">
                ORDERS
              </p>
              <h2 className="mt-3 font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3rem)] leading-tight font-semibold tracking-[-.04em]">
                Purchase order summaries.
              </h2>
            </MotionReveal>
            <div className="mt-7 grid gap-4 md:grid-cols-2">
              {orders.map(({ appendix, title, details }) => (
                <MotionReveal key={appendix}>
                  <Card
                    role="article"
                    className="h-full gap-0 rounded-none border border-[#d6d2c8] bg-[#f3f1f4] p-5 sm:p-7"
                  >
                    <p className="text-[10px] font-bold tracking-[.16em] text-[#b32f2b]">
                      APPENDIX {appendix}
                    </p>
                    <h3 className="mt-3 font-(family-name:--font-radio-canada) text-xl font-semibold text-[#0b2553]">
                      {title}
                    </h3>
                    <ul className="mt-4 space-y-3 border-t border-[#e4e1d9] pt-4 text-[13px] leading-6 text-[#20314a]">
                      {details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </Card>
                </MotionReveal>
              ))}
            </div>
            <p className="mt-5 border-l-2 border-[#cf342d] bg-white px-4 py-3 text-[13px] leading-6 text-[#20314a]">
              The Hyundai E&amp;C order (Appendices D and E) is marked
              RESTRICTED by Hyundai E&amp;C on its face. This page presents a
              summary only and does not republish the order documents.
            </p>
          </div>
        </section>

        <section className="paper-grid border-y border-[#d6d2c8] bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <MotionReveal>
              <p className="text-[11px] font-bold tracking-[.18em] text-[#b32f2b]">
                CERTIFICATES AND REGISTRATION
              </p>
              <h2 className="mt-3 font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3rem)] leading-tight font-semibold tracking-[-.04em]">
                Details taken from the certificates.
              </h2>
              <p className="mt-4 max-w-3xl text-[14px] leading-6 text-[#62645f]">
                Both certificates are reproduced in the company profile
                appendix: the ICV Certificate (Appendix G) and VAT Registration
                Certificate (Appendix H).
              </p>
            </MotionReveal>
            <div className="mt-7 grid gap-4 lg:grid-cols-2">
              <CertificateDetails title="In-Country Value (ICV) Certificate" details={icvDetails} />
              <CertificateDetails
                title="Value Added Tax (VAT) Registration Certificate"
                details={vatDetails}
              />
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <MotionReveal>
              <p className="text-[11px] font-bold tracking-[.18em] text-[#b32f2b]">
                APPENDIX
              </p>
              <h2 className="mt-3 font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3rem)] leading-tight font-semibold tracking-[-.04em]">
                Documents A-H.
              </h2>
              <p className="mt-4 max-w-3xl text-[14px] leading-6 text-[#62645f]">
                The following pages of the profile reproduce documents held by
                PRITCO, in full and as provided.
              </p>
            </MotionReveal>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {appendices.map(([letter, description]) => (
                <Card
                  key={letter}
                  className="flex-row items-start gap-4 rounded-none border border-[#d6d2c8] bg-[#f3f1f4] p-5 sm:p-6"
                >
                  <span className="font-(family-name:--font-radio-canada) text-3xl font-semibold text-[#cf342d]">
                    {letter}
                  </span>
                  <p className="text-[13px] leading-6 text-[#20314a]">
                    {description}
                  </p>
                </Card>
              ))}
            </div>
            <p className="mt-5 text-xs leading-5 text-[#62645f]">
              Prices and some contact details in the original order copies are
              blurred. The Hyundai E&amp;C order is marked RESTRICTED by its
              issuer.
            </p>
          </div>
        </section>
      </main>
    </HomeAnimations>
  );
}
