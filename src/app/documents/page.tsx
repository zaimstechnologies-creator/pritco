import type { StaticImageData } from "next/image";
import { ChapterOpener, type Fact } from "@/components/chapter/ChapterOpener";
import { PageMotion } from "@/components/chapter/PageMotion";
import { SectionHead } from "@/components/chapter/parts";
import { DocumentGrid } from "@/components/documents/DocumentGrid";
import appendixA from "@/components/assets/images/documents/appendix-a.jpg";
import appendixB from "@/components/assets/images/documents/appendix-b.jpg";
import appendixC from "@/components/assets/images/documents/appendix-c.jpg";
import appendixD from "@/components/assets/images/profile/profile-29.jpg";
import appendixE from "@/components/assets/images/profile/profile-30.jpg";
import appendixF from "@/components/assets/images/documents/appendix-f.jpg";
import appendixG from "@/components/assets/images/documents/appendix-g.jpg";
import appendixH from "@/components/assets/images/documents/appendix-h.jpg";

export const metadata = {
  title: "Orders and Certificates | PRITCO",
  description:
    "PRITCO's ICV certificate No. 142886 and UAE VAT registration (TRN 100290256500003), with four purchase orders from HDGSK JV, Teega Kapal International, Samsung C&T and Hyundai E&C, each shown and described in full.",
};

type DocumentRecord = {
  /** Anchor id on the page. */
  slug: string;
  /** Group heading in the orders section. */
  category?: "Purchase orders" | "Supporting documents";
  kind: string;
  title: string;
  issuer: string;
  date: string;
  /** Written for someone who cannot see the scan: what is on the page. */
  shows: string;
  /** Up to four facts a buyer checks first. */
  keyFacts: readonly (readonly [string, string])[];
  /** Everything else, as printed on the document or stated in the profile. */
  details: readonly (readonly [string, string])[];
  image: StaticImageData;
  note?: string;
};

const certificates: readonly DocumentRecord[] = [
  {
    slug: "icv-certificate",
    kind: "Certificate",
    title: "In-Country Value (ICV) Certificate",
    issuer: "ICV programme, verified by Humaid Al Kaabi Accounts Audit",
    date: "Issued 28.08.2025",
    shows:
      "A one-page certificate headed In-Country Value Certificate, with the ICV programme logo at the top right. It names PRIORITIZE GENERAL TRADING L.L.C and shows the ICV score, 29.13%, in a box at the centre. Below are the licence number, company type and financial year end, a QR code to verify the certificate's status, and the signatures of the company owner and the certification body's approver.",
    keyFacts: [
      ["ICV score", "29.13%"],
      ["Certificate No.", "142886"],
      ["Issue date", "28.08.2025"],
      ["Valid until", "11.06.2026"],
    ],
    details: [
      ["Company", "PRIORITIZE GENERAL TRADING L.L.C"],
      ["License No.", "725054"],
      ["Company type", "SME in UAE"],
      ["Company based in", "Within UAE"],
      ["Company business", "Service Provider"],
      ["Financial year end date", "31.12.2024"],
      ["Certificate issued based on", "ICV Version 3.0"],
      ["Signed on behalf of Supplier", "Zain Ul Hassan Abdul Razzaq, Owner"],
      [
        "Verified as per ICV Agreed Upon Procedures (AUP)",
        "Humaid Al Kaabi, Approver, Humaid Al Kaabi Accounts Audit, on behalf of the Certification Body",
      ],
    ],
    image: appendixG,
    note: "The validity end date printed on this certificate, 11.06.2026, has passed.",
  },
  {
    slug: "vat-certificate",
    kind: "Certificate",
    title: "VAT Registration Certificate, United Arab Emirates",
    issuer: "Federal Tax Authority",
    date: "Issued 07/02/2024",
    shows:
      "A one-page certificate from the Federal Tax Authority, written in both Arabic and English, with the UAE emblem and the authority's logo at the top. It certifies that PRIORITIZE GENERAL TRADING LLC is registered for Value Added Tax, and lists the Tax Registration Number, registered address, effective registration date, tax periods and the Dubai licence held by the company. A QR code and the date of issue are at the bottom.",
    keyFacts: [
      ["TRN", "100290256500003"],
      ["Effective from", "01/01/2018"],
      ["Date of issue", "07/02/2024"],
      ["Licence listed", "725054"],
    ],
    details: [
      [
        "Issuing authority",
        "Federal Tax Authority: Certificate of Registration for Value Added Tax in the United Arab Emirates, issued under Art. 4 of Federal Decree-Law No. 13 of 2016",
      ],
      ["Legal name of entity (English)", "PRIORITIZE GENERAL TRADING LLC"],
      ["Registered address", "R1008-1, Ras Al Khor Industrial Third, Ras Al Khor, Dubai, 300526, Dubai"],
      [
        "Branch / licence listed",
        "PRIORITIZE GENERAL TRADING L.L.C, License Number 725054; License Issuing Authority: Dubai Economy and Tourism",
      ],
    ],
    image: appendixH,
  },
];

const orders: readonly DocumentRecord[] = [
  {
    slug: "hdgsk-jv-order",
    category: "Purchase orders",
    kind: "Purchase order",
    title: "HDGSK JV, Karbala Refinery Project (KRP), Iraq",
    issuer: "HDGSK JV (Hyundai E&C, GS E&C and SK E&C)",
    date: "Date blurred on the copy",
    shows:
      "A one-page purchase order with the HDGSK JV logo, made up of the Hyundai, GS E&C and SK E&C logos, at the top left. The project title reads Karbala Refinery Project (KRP), Iraq, and the vendor is Prioritize General Trading LLC. There is one line item, Temporary Pipes 18 inch and 24 inch, followed by special conditions A to C. At the bottom right it is signed by Park, Sang Wook, Field Purchase Manager, and countersigned and stamped by the vendor. Prices and several reference fields are blurred.",
    keyFacts: [
      ["Item", 'Temporary Pipes 18" & 24"'],
      ["Ordered by", "Park, Sang Wook"],
      ["Project", "Karbala Refinery Project"],
    ],
    details: [
      ["Vendor", "Prioritize General Trading LLC"],
      ["Ordered by", "Park, Sang Wook, Field Purchase Manager, Karbala Refinery Project, Iraq"],
      [
        "Conditions on the order",
        "Visual receiving inspection on arrival at the HDGSK JV job site, acceptance or rejection following that inspection, and submission of the original invoice.",
      ],
    ],
    image: appendixA,
  },
  {
    slug: "teega-kapal-order",
    category: "Purchase orders",
    kind: "Purchase order",
    title: "Teega Kapal International Sdn. Bhd., PO No. 2024-0404202400005",
    issuer: "Teega Kapal International Sdn. Bhd.",
    date: "04/04/2024",
    shows:
      "A one-page purchase order on Teega Kapal International letterhead, dated 04/04/2024, with the PO number at the top right. The vendor box shows Prioritize General Trading LLC, Admin Department, at its Dubai address. A row of terms gives the requisitioner, Eui Yeop Chung, shipping by sea, F.O.B. China and DDP shipping terms. Three line items list A672 Gr.C65 pipe in sizes 18, 24 and 26, priced per metre. A special instruction requires test certificates on delivery. Both companies' stamps are at the bottom. Quantities, prices and the ship-to address are blurred.",
    keyFacts: [
      ["PO No.", "2024-0404202400005"],
      ["Date", "04/04/2024"],
      ["Shipping terms", "DDP"],
    ],
    details: [
      [
        "Vendor",
        "Prioritize General Trading LLC, AF11, 1st Floor, Block 1A, Samari Retail, Ras Al Khor Industrial 3, Dubai, UAE. Phone on the order: 00971 4 294 0020.",
      ],
      [
        "Items",
        "Pipe, B36.10M, BE, A672 Gr.C65, CL.12, EFW. Size 18, SHC 1: S-20; Size 24, SHC 1: S-STD; Size 26, SHC 1: S-XS. Unit: metre.",
      ],
      [
        "Terms on the order",
        "Ship via sea, F.O.B. China, shipping terms DDP. Requisitioner: Eui Yeop Chung. Test certificates for the pipes must be provided on delivery.",
      ],
    ],
    image: appendixB,
  },
  {
    slug: "samsung-ct-order",
    category: "Purchase orders",
    kind: "Purchasing order",
    title: "Samsung C&T Purchasing Order No. 0200",
    issuer: "Samsung C&T",
    date: "October 2022",
    shows:
      "A one-page purchasing order on Samsung C&T letterhead, numbered 0200, for the UAE Lightning HVDC Transmission Project. The supplier table names Prioritize General Trading LLC at AF11, Block 1-A, Ras Al Khor Industrial Area 3, Dubai. Four items are listed with their specifications, priced in AED: portable steel fence, fence clamps, fence concrete foundations and material packing. A delivery table gives Musaffah Port, Abu Dhabi. Three numbered conditions sit at the bottom, beside the Samsung C&T stamp and the date. Quantities and prices are blurred.",
    keyFacts: [
      ["Order No.", "0200"],
      ["Date", "October 2022"],
      ["Delivery", "Musaffah Port, Abu Dhabi"],
    ],
    details: [
      ["Project", "UAE Lightning [HVDC Transmission] Project"],
      ["Supplier", "Prioritize General Trading LLC, AF11, Block 1-A, Ras Al Khor Industrial Area 3, Dubai, UAE"],
      [
        "Items",
        '2m x 2m portable steel fence, 1 5/8" pipe, green; chain link fence panel clamps / kennel clamps 1-5/8" x 1-5/8"; fence concrete foundation 350mm x 300mm x 200mm; material packing.',
      ],
      [
        "Delivery",
        "Steel fence, concrete blocks and steel clamps to Musaffah Port, Abu Dhabi, packed as instructed by the client's logistics team.",
      ],
    ],
    image: appendixC,
  },
  {
    slug: "hyundai-ec-order",
    category: "Purchase orders",
    kind: "Purchase order",
    title: "Hyundai E&C PO No. SACE-GEN-CAMP-0091",
    issuer: "Branch of Hyundai Engineering & Construction Co., Ltd., Al Khobar",
    date: "31-Dec-2023",
    shows:
      "A one-page purchase order on Hyundai E&C letterhead, from the Branch of Hyundai Eng. & Const. Co., Ltd. in Al Khobar, marked RESTRICTED at the top right. It is addressed to Prioritize General Trading LLC in Dubai, with PRITCO's TRN, and shows P/O date 31-Dec-2023 and P/O No. SACE-GEN-CAMP-0091. Numbered sections list the goods (amplifier with horn speaker), the P/O amount (blurred), payment terms, delivery terms (DAP to Jafurah Site Package-3 within 25 days), and other terms on quality and replacement of defective material. At the bottom are the Hyundai E&C stamp for the client and the signature and blue PRITCO stamp for the contractor.",
    keyFacts: [
      ["PO No.", "SACE-GEN-CAMP-0091"],
      ["PO date", "31-Dec-2023"],
      ["Delivery", "DAP to Jafurah Site Package-3"],
    ],
    details: [
      ["Client", "Branch of Hyundai Engineering & Construction Co., Ltd., Al Khobar, Saudi Arabia"],
      ["Project", "Jafurah Utilities, Sulfur and Interconnecting Systems (Pkg-3)"],
      ["Goods", "Amplifier with horn speaker"],
      [
        "Terms on the order",
        "Delivery DAP to Jafurah Site Package-3 within 25 days of the purchase order or as per client schedule. Payment 100% within 30 days against tax e-invoice and counter-signed delivery / dispatch note.",
      ],
    ],
    image: appendixD,
  },
  {
    slug: "hyundai-ec-scope",
    category: "Supporting documents",
    kind: "Scope of supply",
    title: "Scope of supply for PO No. SACE-GEN-CAMP-0091",
    issuer: "Hyundai E&C",
    date: "31-Dec-2023",
    shows:
      "Page 2 of the Hyundai E&C purchase order, headed Scope of Supply, marked RESTRICTED at the top right. It shows PO No. SACE-GEN-CAMP-0091, dated 31-Dec-2023, for Jafurah Utilities, Sulfur and Interconnecting Systems (Pkg-3). A table lists a SAST 1000-watt mixer amplifier, quantity 1, a 150-watt horn speaker, quantity 4, and a delivery charge. PRITCO's price columns are blurred. A note under the table says the prices are as per quotation QT-202300515, and the Hyundai E&C stamp sits over the totals. The rest of the page is blank.",
    keyFacts: [
      ["Mixer amplifier", "SAST, 1000W, qty 1"],
      ["Horn speaker", "150W, qty 4"],
      ["Quotation ref.", "QT-202300515"],
    ],
    details: [
      ["Project", "Jafurah Utilities, Sulfur and Interconnecting Systems (Pkg-3)"],
      [
        "Scope of supply",
        "Mixer amplifier, SAST, 1000W, qty 1; horn speaker, 150W, qty 4; plus delivery charge.",
      ],
      ["Prices", "As per PRITCO quotation ref. QT-202300515, dated 16 December 2023."],
    ],
    image: appendixE,
  },
  {
    slug: "pritco-quotation",
    category: "Supporting documents",
    kind: "Quotation",
    title: "PRITCO quotation to Hyundai Engineering & Construction Co., Ltd.",
    issuer: "Prioritize General Trading LLC",
    date: "16 December 2023",
    shows:
      "A one-page quotation on Prioritize General Trading LLC letterhead, with the line Excellent Service is our Priority in English and Arabic at the top. It is addressed to Hyundai Engineering & Construction Co., Ltd. and dated December 16, 2023. Item 1 is a 1000W PA mix amplifier with siren system, brand SAST, with an 8-zone output for emergency broadcast. Item 2 is a horn speaker. Both are available after 25 working days. Remarks list lead time, payment, delivery terms and a 12-day validity. It is stamped and approved at the bottom, above the head office address and phone. Prices and the quotation number are blurred.",
    keyFacts: [
      ["Date", "16 December 2023"],
      ["Delivery terms", "DDP to Saudi project site"],
      ["Lead time", "25 working days"],
    ],
    details: [
      ["Addressed to", "Hyundai Engineering & Construction Co., Ltd."],
      ["Goods", "1000W PA mixer amplifier with siren system (SAST) and horn speakers"],
      [
        "Letterhead",
        "Head office address AF11, First Floor, Block 1-A, Samari Retail, Ras Al Khor Industrial Area 3, Dubai, and phone +971 4 294 0020",
      ],
      ["Referred to in", "Hyundai E&C PO No. SACE-GEN-CAMP-0091 and its scope of supply"],
    ],
    image: appendixF,
  },
];

const facts: Fact[] = [
  { value: "4", label: "Purchase orders from project clients", count: true },
  { value: "2", label: "Supporting documents", count: true },
  { value: "2", label: "Registration certificates", count: true },
  { value: "29.13%", label: "ICV score", count: true },
];

const registration = [
  { label: "Dubai licence", value: "725054", note: "Dubai Economy and Tourism" },
  { label: "VAT TRN", value: "100290256500003", note: "Effective 01/01/2018" },
  { label: "ICV certificate", value: "142886", note: "Score 29.13%" },
] as const;

export default function DocumentsPage() {
  return (
    <main className="paper-grid text-primary">
      <PageMotion />
      <ChapterOpener
        title="Purchase orders and registration certificates."
        lead="Four purchase orders from project clients, the documents behind one of them, and PRITCO's UAE registration certificates. Select any document to see it full size with its details."
        image={appendixG}
        imageAlt="In-Country Value certificate No. 142886 issued to Prioritize General Trading L.L.C, showing an ICV score of 29.13%"
        imageFit="contain"
        caption="Prices and some contact details are blurred in the originals and remain blurred here."
        links={[
          { label: "Purchase orders", href: "#orders" },
          { label: "Certificates", href: "#certificates" },
        ]}
        facts={facts}
      />

      {/* Orders */}
      <section id="orders" aria-labelledby="orders-heading" className="scroll-mt-24 py-24 sm:py-32">
        <div className="container-page">
          <SectionHead id="orders-heading" title="Orders placed by project clients.">
            <p>
              Four purchase orders placed with Prioritize General Trading LLC,
              with the scope of supply and quotation behind the Hyundai E&amp;C
              order. Prices are blurred in the copies, so no order values are
              stated.
            </p>
          </SectionHead>

          <div className="mt-14">
            <DocumentGrid items={orders} />
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section id="certificates" aria-labelledby="certificates-heading" className="scroll-mt-24 border-t border-primary/12 bg-white/70 py-24 sm:py-32">
        <div className="container-page">
          <SectionHead id="certificates-heading" title="Certificates and registration.">
            <p>
              PRITCO (Prioritize General Trading &amp; Contracting) trades as
              Prioritize General Trading LLC in the UAE. The details below are
              taken from the certificates themselves.
            </p>
          </SectionHead>

          <dl data-file="children" className="mt-14 grid border-t border-primary/15 sm:grid-cols-3">
            {registration.map(({ label, value, note }, i) => (
              <div key={label} className={`flex flex-col border-b border-primary/15 py-7 ${i ? "sm:border-l sm:pl-6" : "sm:pr-6"}`}>
                <dt className="order-2 mt-1.5 text-[14px] text-muted-foreground">
                  {label}, {note}
                </dt>
                <dd className="type-row order-1 text-primary tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-14">
            <DocumentGrid items={certificates} />
          </div>

          <p className="mt-14 max-w-3xl text-[14px] leading-6 text-muted-foreground">
            Branded visuals and some photographs on this site are illustrative and
            are not photographs of PRITCO sites. Project gallery photographs were
            supplied by PRITCO.
          </p>
        </div>
      </section>
    </main>
  );
}
