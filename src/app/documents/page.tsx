import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, ShieldAlert } from "lucide-react";
import { HomeAnimations, MotionReveal } from "@/components/home/HomeAnimations";
import { Card } from "@/components/ui/card";
import appendixA from "@/components/assets/images/documents/appendix-a.jpg";
import appendixB from "@/components/assets/images/documents/appendix-b.jpg";
import appendixC from "@/components/assets/images/documents/appendix-c.jpg";
import appendixF from "@/components/assets/images/documents/appendix-f.jpg";
import appendixG from "@/components/assets/images/documents/appendix-g.jpg";
import appendixH from "@/components/assets/images/documents/appendix-h.jpg";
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
      "Ordered by Park, Sang Wook, Field Purchase Manager, Karbala Refinery Project, Iraq.",
      "The order requires visual receiving inspection on arrival at the HDGSK JV job site, acceptance or rejection following that inspection, and submission of the original invoice.",
    ],
  },
  {
    appendix: "B",
    title: "Teega Kapal International Sdn. Bhd.",
    details: [
      "PO No. 2024-0404202400005, dated 04/04/2024.",
      "Vendor: Prioritize General Trading LLC, AF11, 1st Floor, Block 1A, Samari Retail, Ras Al Khor Industrial 3, Dubai, UAE. Phone on the order: 00971 4 294 0020.",
      "Pipe, B36.10M, BE, A672 Gr.C65, CL.12, EFW - size 18, SHC 1: S-20; size 24, SHC 1: S-STD; size 26, SHC 1: S-XS. Unit: metre.",
      "Ship via sea, F.O.B. China, shipping terms DDP. Requisitioner: Eui Yeop Chung. Test certificates for the pipes must be provided on delivery.",
    ],
  },
  {
    appendix: "C",
    title: "Samsung C&T - Purchasing Order No. 0200",
    details: [
      "UAE Lightning [HVDC Transmission] Project. Order dated October 2022.",
      "Supplier: Prioritize General Trading LLC, AF11, Block 1-A, Ras Al Khor Industrial Area 3, Dubai, UAE.",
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

const appendices: {
  letter: string;
  description: string;
  image?: StaticImageData;
  imageAlt?: string;
  restricted?: boolean;
}[] = [
  {
    letter: "A",
    description:
      "HDGSK JV purchase order - Karbala Refinery Project (KRP), Iraq - Temporary Pipes 18″ & 24″",
    image: appendixA,
    imageAlt: "Appendix A purchase order for HDGSK JV, Karbala Refinery Project.",
  },
  {
    letter: "B",
    description:
      "Teega Kapal International Sdn. Bhd. purchase order No. 2024-0404202400005, dated 04/04/2024 - pipe supply",
    image: appendixB,
    imageAlt:
      "Appendix B pipe purchase order from Teega Kapal International Sdn. Bhd.",
  },
  {
    letter: "C",
    description:
      "Samsung C&T purchasing order No. 0200, October 2022 - UAE Lightning [HVDC Transmission] Project",
    image: appendixC,
    imageAlt:
      "Appendix C Samsung C&T purchasing order for the UAE Lightning HVDC Transmission Project.",
  },
  {
    letter: "D",
    description:
      "Hyundai E&C purchase order No. SACE-GEN-CAMP-0091, dated 31-Dec-2023 - amplifier with horn speaker, Jafurah (Pkg-3)",
    restricted: true,
  },
  {
    letter: "E",
    description: "Scope of supply for PO No. SACE-GEN-CAMP-0091",
    restricted: true,
  },
  {
    letter: "F",
    description:
      "PRITCO quotation to Hyundai Engineering & Construction Co., Ltd., dated 16 December 2023",
    image: appendixF,
    imageAlt:
      "Appendix F PRITCO quotation to Hyundai Engineering & Construction Co., Ltd.",
  },
  {
    letter: "G",
    description:
      "In-Country Value (ICV) Certificate No. 142886 - Prioritize General Trading L.L.C",
    image: appendixG,
    imageAlt: "Appendix G In-Country Value certificate No. 142886.",
  },
  {
    letter: "H",
    description: "VAT Registration Certificate - TRN 100290256500003",
    image: appendixH,
    imageAlt:
      "Appendix H UAE VAT Registration Certificate for Prioritize General Trading LLC.",
  },
];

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
  ["Signed on behalf of Supplier", "Zain Ul Hassan Abdul Razzaq - Owner"],
  [
    "Verified as per ICV Agreed Upon Procedures (AUP)",
    "Humaid Al Kaabi - Approver, Humaid Al Kaabi Accounts Audit, on behalf of the Certification Body",
  ],
] as const;

const vatDetails = [
  [
    "Issuing authority",
    "Federal Tax Authority - Certificate of Registration for Value Added Tax in the United Arab Emirates, issued under Art. 4 of Federal Decree-Law No. 13 of 2016",
  ],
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
  appendix,
  details,
}: {
  title: string;
  appendix: string;
  details: readonly (readonly [string, string])[];
}) {
  return (
    <Card
      role="article"
      className="h-full gap-0 rounded-lg border border-[#d6d2c8] bg-white p-0 shadow-sm"
    >
      <div className="border-b border-white/15 bg-[#0b2553] px-5 py-5 text-white sm:px-6">
        <p className="text-[10px] font-bold tracking-[.16em] text-[#ffb4a9]">
          APPENDIX {appendix}
        </p>
        <h3 className="mt-2 font-(family-name:--font-radio-canada) text-xl font-semibold">
          {title}
        </h3>
      </div>
      <dl className="divide-y divide-[#e4e1d9]">
        {details.map(([label, value]) => (
          <div
            key={label}
            className="grid gap-1 px-5 py-3 odd:bg-white even:bg-[#f7f6f2] sm:grid-cols-[minmax(150px,.7fr)_1.3fr] sm:gap-4 sm:px-6"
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
          <MotionReveal className="relative mx-auto grid max-w-7xl items-end gap-9 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_270px] lg:gap-14 lg:px-12">
            <div>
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
            </div>
            <dl className="grid grid-cols-3 divide-x divide-white/20 border border-white/20 bg-[#09182b]/45 p-4 backdrop-blur-sm lg:grid-cols-1 lg:divide-x-0 lg:divide-y lg:py-2">
              {[
                ["04", "PURCHASE ORDERS"],
                ["02", "CERTIFICATES"],
                ["08", "APPENDICES"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="flex flex-col px-3 py-2 first:pl-0 last:pr-0 lg:px-2 lg:py-3"
                >
                  <dt className="order-2 mt-2 text-[9px] font-bold tracking-[.11em] text-white/70 sm:text-[10px]">
                    {label}
                  </dt>
                  <dd className="order-1 font-(family-name:--font-radio-canada) text-2xl font-semibold leading-none sm:text-3xl">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </MotionReveal>
        </section>

        <nav
          aria-label="On this page"
          className="relative z-10 mx-auto -mt-5 max-w-7xl px-5 sm:px-8 lg:px-12"
        >
          <div className="grid overflow-hidden rounded-lg border border-[#d6d2c8] bg-white shadow-lg sm:grid-cols-3">
            {[
              ["01", "Purchase order summaries", "#orders"],
              ["02", "Certificates and registration", "#certificates"],
              ["03", "Documents A-H", "#appendix-index"],
            ].map(([number, label, href]) => (
              <Link
                key={href}
                href={href}
                className="group flex min-h-16 items-center justify-between gap-3 border-b border-[#e4e1d9] px-4 py-3 transition-colors hover:bg-[#f3f1f4] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#cf342d] last:border-b-0 sm:border-r sm:border-b-0 sm:px-5 sm:last:border-r-0"
              >
                <span className="flex items-center gap-3">
                  <span className="font-(family-name:--font-radio-canada) text-sm font-semibold text-[#cf342d]">
                    {number}
                  </span>
                  <span className="text-[12px] font-semibold leading-5 text-[#0b2553] sm:text-[13px]">
                    {label}
                  </span>
                </span>
                <ArrowDownRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#62645f] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </Link>
            ))}
          </div>
        </nav>

        <section
          id="orders"
          className="paper-grid scroll-mt-24 border-b border-[#d6d2c8] bg-[#f7f6f2] py-16 sm:py-20 lg:py-24"
        >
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
                <MotionReveal key={appendix} className="h-full">
                  <Card
                    role="article"
                    className="h-full gap-0 rounded-lg border border-[#d6d2c8] bg-white p-0 shadow-sm hover:border-[#b32f2b]/50 hover:shadow-lg"
                  >
                    <div className="flex items-start justify-between gap-4 border-b border-[#e4e1d9] px-5 py-5 sm:px-7">
                      <div>
                        <p className="text-[10px] font-bold tracking-[.16em] text-[#b32f2b]">
                          APPENDIX {appendix}
                        </p>
                        <h3 className="mt-2 font-(family-name:--font-radio-canada) text-xl font-semibold text-[#0b2553]">
                          {title}
                        </h3>
                      </div>
                      <span
                        aria-hidden="true"
                        className="font-(family-name:--font-radio-canada) text-4xl leading-none font-semibold text-[#e2e0dc]"
                      >
                        {appendix.slice(0, 1)}
                      </span>
                    </div>
                    <ul className="flex-1 space-y-3 px-5 py-5 text-[13px] leading-6 text-[#20314a] sm:px-7 sm:py-6">
                      {details.map((detail) => (
                        <li
                          key={detail}
                          className="relative pl-4 before:absolute before:top-[.65em] before:left-0 before:size-1.5 before:rounded-full before:bg-[#cf342d]"
                        >
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </MotionReveal>
              ))}
            </div>
            <div
              role="note"
              className="mt-6 flex items-start gap-3 border border-[#ead9be] bg-[#fff9ed] px-4 py-4 text-[13px] leading-6 text-[#49391f] sm:px-5"
            >
              <ShieldAlert
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-[#9b6418]"
              />
              <p>
                The Hyundai E&amp;C order (Appendices D and E) is marked
                RESTRICTED by Hyundai E&amp;C on its face. This page presents a
                summary only and does not republish the order documents.
              </p>
            </div>
          </div>
        </section>

        <section
          id="certificates"
          className="paper-grid scroll-mt-24 border-y border-[#d6d2c8] bg-white py-16 sm:py-20 lg:py-24"
        >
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
              <CertificateDetails
                title="In-Country Value (ICV) Certificate"
                appendix="G"
                details={icvDetails}
              />
              <CertificateDetails
                title="Value Added Tax (VAT) Registration Certificate"
                appendix="H"
                details={vatDetails}
              />
            </div>
            <p className="mt-5 border-l-2 border-[#b32f2b] bg-[#f7f6f2] px-4 py-3 text-[13px] leading-6 text-[#20314a] sm:px-5">
              The ICV certificate reproduced in the profile states a validity
              end date of 11.06.2026, which has passed.
            </p>
          </div>
        </section>

        <section
          id="appendix-index"
          className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
        >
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
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              {appendices.map(
                ({ letter, description, image, imageAlt, restricted }) => (
                <Card
                  key={letter}
                  className="gap-0 rounded-lg border border-[#d6d2c8] bg-white p-0 shadow-sm hover:border-[#b32f2b]/50 hover:shadow-lg"
                >
                  <div className="flex items-start gap-4 p-5 sm:p-6">
                    <span className="grid size-11 shrink-0 place-items-center rounded-md bg-[#0b2553] font-(family-name:--font-radio-canada) text-xl font-semibold text-white">
                      {letter}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold tracking-[.16em] text-[#b32f2b]">
                        APPENDIX {letter}
                      </p>
                      <p className="mt-1 text-[13px] leading-6 text-[#20314a]">
                        {description}
                      </p>
                    </div>
                  </div>
                  {image && (
                    <div className="border-t border-[#e4e1d9] bg-[#f7f6f2] p-3 sm:p-4">
                      <a
                        href={image.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open the full-size scan for Appendix ${letter}`}
                        className="group/scan block cursor-zoom-in"
                      >
                        <Image
                          src={image}
                          alt={imageAlt ?? `Appendix ${letter} document scan`}
                          sizes="(max-width: 767px) 100vw, 50vw"
                          className="mx-auto h-auto max-h-[34rem] w-auto max-w-full object-contain transition-transform duration-300 group-hover/scan:scale-[1.01]"
                        />
                        <span className="mt-3 flex items-center justify-between border-t border-[#d6d2c8] pt-3 text-[12px] font-semibold text-[#0b2553]">
                          Open full-size scan
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-4 text-[#b32f2b]"
                          />
                        </span>
                      </a>
                    </div>
                  )}
                  {restricted && (
                    <div
                      role="note"
                      className="mt-auto flex items-start gap-3 border-t border-[#ead9be] bg-[#fff9ed] px-5 py-4 text-[12px] leading-5 text-[#49391f] sm:px-6"
                    >
                      <ShieldAlert
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-[#9b6418]"
                      />
                      <p>
                        Marked RESTRICTED by Hyundai E&amp;C on its face. This
                        page presents a summary only and does not republish the
                        document.
                      </p>
                    </div>
                  )}
                </Card>
                ),
              )}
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
