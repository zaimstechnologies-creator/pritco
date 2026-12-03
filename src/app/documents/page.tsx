import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  BadgeCheck,
  CircleCheck,
  Expand,
  FileText,
  Receipt,
  ShieldAlert,
} from "lucide-react";
import { HomeAnimations, MotionReveal } from "@/components/home/HomeAnimations";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "cn";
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

/* ---------- shared styles (brand: navy #0b2553, red #cf342d / #b32f2b, cream #f7f6f2) ---------- */

const cardBase =
  "h-full gap-0 rounded-2xl border border-[#e2ded5] bg-white py-0 ring-0 shadow-[0_1px_2px_rgba(11,37,83,.06),0_18px_40px_-28px_rgba(11,37,83,.45)] hover:border-[#cf342d]/35 hover:shadow-[0_1px_2px_rgba(11,37,83,.06),0_28px_55px_-26px_rgba(11,37,83,.5)] [--card-spacing:--spacing(6)]";

const primaryButton = cn(
  buttonVariants({ size: "lg" }),
  "h-11 w-full justify-between rounded-xl bg-[#0b2553] px-4 text-[13px] font-semibold text-white hover:bg-[#cf342d]",
);

const outlineButton = cn(
  buttonVariants({ variant: "outline", size: "lg" }),
  "h-11 w-full justify-between rounded-xl border-[#d6d2c8] bg-white px-4 text-[13px] font-semibold text-[#0b2553] hover:border-[#0b2553] hover:bg-[#0b2553] hover:text-white",
);

const eyebrow = "text-[10px] font-bold tracking-[.16em] text-[#b32f2b] uppercase";
const display = "font-(family-name:--font-radio-canada)";

/* ---------- data ---------- */

const orders = [
  {
    appendix: "A",
    client: "HDGSK JV",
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
    client: "Teega Kapal",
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
    client: "Samsung C&T",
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
    client: "Hyundai E&C",
    title: "Hyundai E&C - PO No. SACE-GEN-CAMP-0091",
    details: [
      "Branch of Hyundai Engineering & Construction Co., Ltd., Al Khobar, Saudi Arabia. PO date: 31-Dec-2023.",
      "Project: Jafurah Utilities, Sulfur and Interconnecting Systems (Pkg-3). Goods: amplifier with horn speaker.",
      "Scope: mixer amplifier, SAST, 1000W, quantity 1; horn speaker, 150W, quantity 4; plus delivery charge. Prices as per PRITCO quotation ref. QT-202300515, dated 16 December 2023.",
      "Delivery DAP to Jafurah Site Package-3 within 25 days of the purchase order or as per client schedule. Payment 100% within 30 days against tax e-invoice and counter-signed delivery / dispatch note.",
    ],
  },
] as const;

type Appendix = {
  letter: string;
  title: string;
  description: string;
  image?: StaticImageData;
  imageAlt?: string;
  /** Shown as a summary sheet when there is no scan. Keep entries short. */
  sheet?: { reference: string; lines: readonly string[] };
};

const appendices: Appendix[] = [
  {
    letter: "A",
    title: "Purchase order",
    description:
      "HDGSK JV purchase order - Karbala Refinery Project (KRP), Iraq - Temporary Pipes 18″ & 24″",
    image: appendixA,
    imageAlt: "Appendix A purchase order for HDGSK JV, Karbala Refinery Project.",
  },
  {
    letter: "B",
    title: "Purchase order",
    description:
      "Teega Kapal International Sdn. Bhd. purchase order No. 2024-0404202400005, dated 04/04/2024 - pipe supply",
    image: appendixB,
    imageAlt:
      "Appendix B pipe purchase order from Teega Kapal International Sdn. Bhd.",
  },
  {
    letter: "C",
    title: "Purchasing order",
    description:
      "Samsung C&T purchasing order No. 0200, October 2022 - UAE Lightning [HVDC Transmission] Project",
    image: appendixC,
    imageAlt:
      "Appendix C Samsung C&T purchasing order for the UAE Lightning HVDC Transmission Project.",
  },
  {
    letter: "D",
    title: "Purchase order",
    description:
      "Hyundai E&C purchase order No. SACE-GEN-CAMP-0091, dated 31-Dec-2023 - amplifier with horn speaker, Jafurah (Pkg-3)",
    sheet: {
      reference: "SACE-GEN-CAMP-0091",
      lines: ["Dated 31-Dec-2023", "Jafurah (Pkg-3)", "Amplifier with horn speaker"],
    },
  },
  {
    letter: "E",
    title: "Scope of supply",
    description: "Scope of supply for PO No. SACE-GEN-CAMP-0091",
    sheet: {
      reference: "SACE-GEN-CAMP-0091",
      lines: [
        "Mixer amplifier, 1000W × 1",
        "Horn speaker, 150W × 4",
        "Delivery charge",
      ],
    },
  },
  {
    letter: "F",
    title: "Quotation",
    description:
      "PRITCO quotation to Hyundai Engineering & Construction Co., Ltd., dated 16 December 2023",
    image: appendixF,
    imageAlt:
      "Appendix F PRITCO quotation to Hyundai Engineering & Construction Co., Ltd.",
  },
  {
    letter: "G",
    title: "ICV certificate",
    description:
      "In-Country Value (ICV) Certificate No. 142886 - Prioritize General Trading L.L.C",
    image: appendixG,
    imageAlt: "Appendix G In-Country Value certificate No. 142886.",
  },
  {
    letter: "H",
    title: "VAT certificate",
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

/** Long values read better across two columns; these span the full width. */
const wideValue = (value: string) => value.length > 48;

/* ---------- building blocks ---------- */

function SectionHeading({
  number,
  label,
  title,
  intro,
}: {
  number: string;
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <MotionReveal className="max-w-3xl">
      <p className="flex items-center gap-3 text-[11px] font-bold tracking-[.18em] text-[#b32f2b]">
        <span className="grid size-7 place-items-center rounded-full bg-[#cf342d] text-[10px] tracking-normal text-white">
          {number}
        </span>
        {label}
      </p>
      <h2
        className={`${display} mt-4 text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-semibold tracking-[-.04em] text-[#0b2553]`}
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-[15px] leading-7 text-[#5b5f66]">{intro}</p>
      )}
    </MotionReveal>
  );
}

function LetterBadge({ letter, size = "md" }: { letter: string; size?: "md" | "lg" }) {
  return (
    <span
      className={cn(
        display,
        "relative grid shrink-0 place-items-center rounded-xl bg-[#0b2553] font-semibold text-white shadow-[0_8px_18px_-8px_rgba(11,37,83,.7)]",
        size === "lg" ? "size-14 text-lg" : "size-10 text-base",
      )}
    >
      {letter}
      <span
        aria-hidden="true"
        className="absolute -right-1 -bottom-1 size-3 rounded-sm bg-[#cf342d] ring-2 ring-white"
      />
    </span>
  );
}

/** Full A4 page, always shown whole (object-contain), on a soft desk-like backdrop. */
function ScanFrame({
  image,
  alt,
  label,
  sizes,
}: {
  image: StaticImageData;
  alt: string;
  label: string;
  sizes: string;
}) {
  return (
    <a
      href={image.src}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group/scan relative block aspect-[1/1.414] cursor-zoom-in overflow-hidden rounded-lg bg-white shadow-[0_14px_30px_-14px_rgba(11,37,83,.5)] ring-1 ring-black/5 transition-transform duration-500 hover:-translate-y-1"
    >
      <Image
        src={image}
        alt={alt}
        fill
        sizes={sizes}
        className="object-contain"
      />
      <span className="absolute inset-0 grid place-items-center bg-[#0b2553]/0 transition-colors duration-300 group-hover/scan:bg-[#0b2553]/50">
        <span className="flex translate-y-2 items-center gap-2 rounded-full bg-white px-4 py-2 text-[12px] font-semibold text-[#0b2553] opacity-0 shadow-lg transition-all duration-300 group-hover/scan:translate-y-0 group-hover/scan:opacity-100">
          <Expand aria-hidden="true" className="size-4 text-[#cf342d]" />
          View full size
        </span>
      </span>
    </a>
  );
}

/** Designed stand-in page for appendices without a scan. Content is kept short so it never clips. */
function SummarySheet({
  title,
  reference,
  lines,
}: {
  title: string;
  reference: string;
  lines: readonly string[];
}) {
  return (
    <div className="relative flex aspect-[1/1.414] flex-col overflow-hidden rounded-lg bg-white shadow-[0_14px_30px_-14px_rgba(11,37,83,.5)] ring-1 ring-black/5">
      <div className="bg-[#0b2553] px-[8%] py-[6%] text-white">
        <p className={`${display} text-[13px] font-semibold`}>Hyundai E&amp;C</p>
        <p className="mt-0.5 text-[9px] font-bold tracking-[.16em] text-[#ffb4a9] uppercase">
          {title}
        </p>
      </div>
      <div aria-hidden="true" className="h-1 bg-linear-to-r from-[#cf342d] to-[#0b2553]" />
      <div className="flex flex-1 flex-col px-[8%] py-[7%]">
        <p className="text-[9px] font-bold tracking-[.14em] text-[#b32f2b] uppercase">
          PO reference
        </p>
        <p className={`${display} mt-1 text-[13px] leading-tight font-semibold break-all text-[#0b2553]`}>
          {reference}
        </p>
        <ul className="mt-[8%] space-y-2.5">
          {lines.map((line) => (
            <li key={line} className="flex items-start gap-2 text-[11px] leading-snug text-[#20314a]">
              <CircleCheck aria-hidden="true" className="mt-px size-3.5 shrink-0 text-[#cf342d]" />
              {line}
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="mt-auto space-y-2 pt-[8%]">
          <div className="h-1.5 w-full rounded-full bg-[#eceef2]" />
          <div className="h-1.5 w-4/5 rounded-full bg-[#eceef2]" />
          <div className="h-1.5 w-3/5 rounded-full bg-[#eceef2]" />
        </div>
      </div>
      <span className="absolute right-[7%] bottom-[5%] rotate-[-12deg] rounded-full border-2 border-[#cf342d]/60 px-2.5 py-1 text-[8px] font-bold tracking-[.18em] text-[#cf342d]/80">
        SUMMARY
      </span>
    </div>
  );
}

function CertificateCard({
  appendix,
  title,
  icon: Icon,
  image,
  imageAlt,
  highlights,
  details,
}: {
  appendix: string;
  title: string;
  icon: typeof BadgeCheck;
  image: StaticImageData;
  imageAlt: string;
  highlights: readonly (readonly [string, string])[];
  details: readonly (readonly [string, string])[];
}) {
  return (
    <Card role="article" className={cn(cardBase, "overflow-hidden lg:grid lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]")}>
      {/* scan first */}
      <div className="relative bg-linear-to-br from-[#0b2553] to-[#09182b] p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 size-64 rounded-full bg-[#cf342d]/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-[280px]">
          <ScanFrame
            image={image}
            alt={imageAlt}
            label={`Open the full-size scan for Appendix ${appendix}`}
            sizes="(max-width: 1023px) 280px, 340px"
          />
        </div>
      </div>

      {/* details */}
      <div className="flex min-w-0 flex-col">
        <CardHeader className="gap-0 border-b border-[#ece9e2] pt-6 sm:px-8">
          <CardDescription className={eyebrow}>Appendix {appendix}</CardDescription>
          <CardTitle className={`${display} mt-2 text-[clamp(1.25rem,2vw,1.6rem)] leading-tight font-semibold text-[#0b2553]`}>
            <h3>{title}</h3>
          </CardTitle>
          <CardAction>
            <span className="grid size-12 place-items-center rounded-xl bg-[#cf342d]/10">
              <Icon aria-hidden="true" className="size-6 text-[#cf342d]" />
            </span>
          </CardAction>
          <dl className="col-span-2 mt-5 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
            {highlights.map(([label, value]) => (
              <div key={label} className="rounded-xl bg-[#f7f6f2] px-4 py-3 ring-1 ring-[#ece9e2]">
                <dt className="text-[10px] font-semibold tracking-[.12em] text-[#62645f] uppercase">
                  {label}
                </dt>
                <dd className={`${display} mt-1 text-xl leading-tight font-semibold break-all text-[#0b2553]`}>
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </CardHeader>
        <CardContent className="grow py-6 sm:px-8">
          <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {details.map(([label, value]) => (
              <div
                key={label}
                className={cn(
                  "border-l-2 border-[#cf342d]/25 pl-3.5",
                  wideValue(value) && "sm:col-span-2",
                )}
              >
                <dt className="text-[11px] font-semibold tracking-[.04em] text-[#62645f]">
                  {label}
                </dt>
                <dd className="mt-1 text-[14px] leading-6 font-medium break-words text-[#0b2553]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </CardContent>
        <CardFooter className="border-[#ece9e2] bg-[#faf9f6] sm:px-8">
          <a
            href={image.src}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(primaryButton, "sm:w-auto sm:gap-6")}
          >
            Open full-size certificate
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </CardFooter>
      </div>
    </Card>
  );
}

/* ---------- page ---------- */

export default function DocumentsPage() {
  return (
    <HomeAnimations>
      <main className="bg-[#FAF8FD] text-[#122033]">
        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-[#09182b] pt-16 pb-24 text-white sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32">
          <Image
            src={profile11}
            alt="Illustrative container ship loading at a port, representing sea freight in the company profile"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#09182b] via-[#09182b]/90 to-[#09182b]/55" />
          <div
            aria-hidden="true"
            className="absolute -right-32 -bottom-32 size-[28rem] rounded-full bg-[#cf342d]/20 blur-3xl"
          />
          <MotionReveal className="relative mx-auto grid max-w-7xl items-end gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14 lg:px-12">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold tracking-[.16em] text-[#ffb4a9] backdrop-blur-sm">
                <FileText aria-hidden="true" className="size-3.5" />
                ORDERS / CERTIFICATES / APPENDIX A-H
              </p>
              <h1 className={`${display} mt-5 max-w-4xl text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.02] font-semibold tracking-tighter`}>
                Orders, certificates and{" "}
                <span className="text-[#ff8f80]">company records.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-[16px] leading-7 text-white/75 sm:text-[17px]">
                Four purchase orders placed with Prioritize General Trading LLC
                are summarised here and reproduced in the company profile
                appendix. Prices in the profile copies are blurred, so no order
                values are stated.
              </p>
            </div>
            <dl className="grid grid-cols-3 gap-3 lg:grid-cols-1">
              {[
                ["04", "Purchase orders"],
                ["02", "Certificates"],
                ["08", "Appendices"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="flex flex-col rounded-xl border border-white/15 bg-white/[.06] px-4 py-4 backdrop-blur-sm lg:flex-row lg:items-center lg:justify-between"
                >
                  <dt className="order-2 mt-1.5 text-[10px] font-bold tracking-[.12em] text-white/65 uppercase lg:order-1 lg:mt-0 lg:text-[11px]">
                    {label}
                  </dt>
                  <dd className={`${display} order-1 text-2xl leading-none font-semibold sm:text-3xl lg:order-2`}>
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </MotionReveal>
        </section>

        {/* ON THIS PAGE */}
        <nav
          aria-label="On this page"
          className="relative z-10 mx-auto -mt-10 max-w-7xl px-5 sm:px-8 lg:px-12"
        >
          <div className="grid gap-2 rounded-2xl border border-[#e2ded5] bg-white p-2 shadow-[0_24px_50px_-28px_rgba(11,37,83,.5)] sm:grid-cols-3">
            {[
              ["01", "Purchase order summaries", "#orders"],
              ["02", "Certificates and registration", "#certificates"],
              ["03", "Documents A-H", "#appendix-index"],
            ].map(([number, label, href]) => (
              <Link
                key={href}
                href={href}
                className="group flex min-h-14 items-center justify-between gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-[#0b2553] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#cf342d]"
              >
                <span className="flex items-center gap-3">
                  <span className={`${display} grid size-8 place-items-center rounded-lg bg-[#cf342d]/10 text-sm font-semibold text-[#cf342d] transition-colors group-hover:bg-[#cf342d] group-hover:text-white`}>
                    {number}
                  </span>
                  <span className="text-[13px] leading-5 font-semibold text-[#0b2553] transition-colors group-hover:text-white">
                    {label}
                  </span>
                </span>
                <ArrowDownRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#62645f] transition-all group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-white"
                />
              </Link>
            ))}
          </div>
        </nav>

        {/* 01 ORDERS */}
        <section id="orders" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <SectionHeading
              number="01"
              label="ORDERS"
              title="Purchase order summaries."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {orders.map(({ appendix, client, title, details }) => (
                <MotionReveal key={appendix} className="h-full">
                  <Card role="article" className={cardBase}>
                    <div aria-hidden="true" className="h-1.5 bg-linear-to-r from-[#0b2553] from-60% to-[#cf342d]" />
                    <CardHeader className="gap-0 pt-6">
                      <CardDescription className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#cf342d]/10 px-2.5 py-1 text-[10px] font-bold tracking-[.14em] text-[#b32f2b]">
                          APPENDIX {appendix}
                        </span>
                        <span className="rounded-full bg-[#0b2553]/[.06] px-2.5 py-1 text-[10px] font-bold tracking-[.1em] text-[#0b2553] uppercase">
                          {client}
                        </span>
                      </CardDescription>
                      <CardTitle className={`${display} mt-3 text-xl leading-snug font-semibold text-[#0b2553]`}>
                        <h3>{title}</h3>
                      </CardTitle>
                      <CardAction>
                        <LetterBadge letter={appendix} size="lg" />
                      </CardAction>
                    </CardHeader>
                    <CardContent className="grow pt-5 pb-6">
                      <ul className="space-y-3 rounded-xl bg-[#f7f6f2] p-4 sm:p-5">
                        {details.map((detail) => (
                          <li key={detail} className="flex gap-3">
                            <CircleCheck
                              aria-hidden="true"
                              className="mt-[3px] size-[18px] shrink-0 text-[#cf342d]"
                            />
                            <span className="text-[13.5px] leading-6 break-words text-[#20314a]">
                              {detail}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                    <CardFooter className="border-[#ece9e2] bg-white">
                      <Link
                        href={`#appendix-${appendix.slice(0, 1).toLowerCase()}`}
                        className={cn(outlineButton, "sm:w-auto sm:gap-6")}
                      >
                        View Appendix {appendix}
                        <ArrowDownRight aria-hidden="true" className="size-4" />
                      </Link>
                    </CardFooter>
                  </Card>
                </MotionReveal>
              ))}
            </div>
            <div
              role="note"
              className="mt-8 flex items-start gap-3 rounded-2xl border border-[#ead9be] bg-[#fff9ed] px-5 py-4 text-[13px] leading-6 text-[#49391f]"
            >
              <ShieldAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#9b6418]" />
              <p>
                The Hyundai E&amp;C order (Appendices D and E) is marked
                RESTRICTED by Hyundai E&amp;C on its face. This page presents a
                summary only and does not republish the order documents.
              </p>
            </div>
          </div>
        </section>

        {/* 02 CERTIFICATES */}
        <section
          id="certificates"
          className="scroll-mt-24 border-y border-[#e2ded5] bg-[#f7f6f2] py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <SectionHeading
              number="02"
              label="CERTIFICATES AND REGISTRATION"
              title="Details taken from the certificates."
              intro="Both certificates are reproduced in the company profile appendix: the ICV Certificate (Appendix G) and VAT Registration Certificate (Appendix H)."
            />
            <div className="mt-10 space-y-8">
              <MotionReveal>
                <CertificateCard
                  appendix="G"
                  title="In-Country Value (ICV) Certificate"
                  icon={BadgeCheck}
                  image={appendixG}
                  imageAlt="Appendix G In-Country Value certificate No. 142886."
                  highlights={[
                    ["ICV score", "29.13%"],
                    ["Certificate No.", "142886"],
                  ]}
                  details={icvDetails}
                />
              </MotionReveal>
              <MotionReveal>
                <CertificateCard
                  appendix="H"
                  title="Value Added Tax (VAT) Registration Certificate"
                  icon={Receipt}
                  image={appendixH}
                  imageAlt="Appendix H UAE VAT Registration Certificate for Prioritize General Trading LLC."
                  highlights={[
                    ["TRN", "100290256500003"],
                    ["Registered", "01/01/2018"],
                  ]}
                  details={vatDetails}
                />
              </MotionReveal>
            </div>
            <p className="mt-8 rounded-r-xl border-l-4 border-[#cf342d] bg-white px-5 py-4 text-[13px] leading-6 text-[#20314a] shadow-sm">
              The ICV certificate reproduced in the profile states a validity
              end date of 11.06.2026, which has passed.
            </p>
          </div>
        </section>

        {/* 03 DOCUMENTS A-H */}
        <section id="appendix-index" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <SectionHeading
              number="03"
              label="APPENDIX"
              title="Documents A-H."
              intro="The following pages of the profile reproduce documents held by PRITCO, in full and as provided."
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {appendices.map(({ letter, title, description, image, imageAlt, sheet }) => (
                <MotionReveal key={letter} className="h-full">
                  <Card
                    id={`appendix-${letter.toLowerCase()}`}
                    className={cn(cardBase, "scroll-mt-28 [--card-spacing:--spacing(5)]")}
                  >
                    {/* 1. full image, fitted */}
                    <div className="relative bg-linear-to-b from-[#eef0f4] to-[#e1e5ec] p-5">
                      <span className="absolute top-3 left-3 z-10">
                        <LetterBadge letter={letter} />
                      </span>
                      <div className="mx-auto max-w-[260px]">
                        {image ? (
                          <ScanFrame
                            image={image}
                            alt={imageAlt ?? `Appendix ${letter} document scan`}
                            label={`Open the full-size scan for Appendix ${letter}`}
                            sizes="(max-width: 639px) 80vw, 260px"
                          />
                        ) : sheet ? (
                          <SummarySheet title={title} {...sheet} />
                        ) : null}
                      </div>
                    </div>

                    {/* 2. text */}
                    <CardHeader className="grow content-start gap-0 border-t border-[#ece9e2] pt-5">
                      <CardDescription className={eyebrow}>
                        Appendix {letter} · {title}
                      </CardDescription>
                      <CardTitle className="mt-2 text-[14px] leading-[1.55] font-semibold break-words text-[#0b2553]">
                        <h3>{description}</h3>
                      </CardTitle>
                    </CardHeader>

                    {/* 3. button */}
                    <CardFooter className="border-0 bg-transparent pt-5">
                      {image ? (
                        <a
                          href={image.src}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={primaryButton}
                        >
                          Open full-size scan
                          <ArrowUpRight aria-hidden="true" className="size-4" />
                        </a>
                      ) : (
                        <Link href="#orders" className={outlineButton}>
                          Read the order summary
                          <ArrowDownRight aria-hidden="true" className="size-4" />
                        </Link>
                      )}
                    </CardFooter>
                  </Card>
                </MotionReveal>
              ))}
            </div>
            <p className="mt-8 text-xs leading-5 text-[#62645f]">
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
