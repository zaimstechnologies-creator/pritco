import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import pritcoLogo from "@/components/assets/images/pritco-logo-wordmark.png";

const serviceLinks = [
  { label: "Engineering & construction", href: "/services#construction" },
  { label: "Gas & water treatment", href: "/services#treatment" },
  { label: "Cathodic protection", href: "/services#cathodic" },
  { label: "SCADA & automation", href: "/services#scada" },
];

const companyLinks = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const columns = [
  { title: "Contracting services", links: serviceLinks },
  { title: "Company", links: companyLinks },
];

const font = "font-(family-name:--font-radio-canada)";

const heading = `${font} text-base font-bold leading-6 text-white`;

const link =
  "text-[15px] leading-6 text-[#A9B8D9] underline decoration-transparent underline-offset-4 transition-colors hover:text-white hover:decoration-[#E11D2E] focus-visible:text-white focus-visible:outline-none focus-visible:decoration-[#E11D2E]";

const iconBox =
  "flex size-9 shrink-0 items-center justify-center rounded-md bg-white/5 text-[#FF4D5E]";

export function PritcoFooter() {
  return (
    <footer className="bg-[#041F4C] text-white">
      {/* Main grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-10 gap-y-12 px-4 pb-14 pt-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Brand */}
        <div className="flex flex-col gap-5 sm:col-span-2 lg:col-span-4">
          <div className="flex items-center gap-3">
            <span className="flex w-fit flex-col items-center rounded-md bg-white px-3 py-2">
              <Image
                src={pritcoLogo}
                alt="PRITCO"
                className="h-8 w-auto object-contain"
              />
              <span className="whitespace-nowrap text-[8px] leading-3 font-semibold tracking-[0.03em] text-[#535C6B]">
                Prioritize General Trading &amp; Contracting
              </span>
            </span>
          </div>
          <p className="max-w-[38ch] text-[15px] leading-7 text-[#A9B8D9]">
            Trusted globally, building the future with excellence. Registered in
            Turkey and focused on industrial and civil contracting.
          </p>
        </div>

        {/* Services + Company */}
        {columns.map((col, i) => (
          <nav
            key={col.title}
            aria-label={col.title}
            className={`flex flex-col gap-5 ${
              i === 0 ? "lg:col-span-3" : "lg:col-span-2"
            }`}
          >
            <h3 className={heading}>{col.title}</h3>
            <ul className="flex flex-col gap-3">
              {col.links.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {/* Contact */}
        <div className="flex flex-col gap-5 sm:col-span-2 lg:col-span-3">
          <h3 className={heading}>Contact</h3>
          <ul className="flex flex-col gap-4">
            <li className="flex items-center gap-3">
              <span className={iconBox}>
                <Phone className="size-4" aria-hidden="true" />
              </span>
              <Link
                href="tel:+902124001020"
                className={`${font} whitespace-nowrap text-base font-bold leading-6 text-white transition-colors hover:text-[#FF4D5E] focus-visible:text-[#FF4D5E] focus-visible:outline-none sm:text-lg`}
              >
                +90 212 400 10 20
              </Link>
            </li>
            <li className="flex items-center gap-3">
              <span className={iconBox}>
                <Mail className="size-4" aria-hidden="true" />
              </span>
              <Link href="mailto:info@pritco.com.tr" className={link}>
                info@pritco.com.tr
              </Link>
            </li>
            <li className="flex items-start gap-3">
              <span className={iconBox}>
                <MapPin className="size-4" aria-hidden="true" />
              </span>
              <address className="text-[15px] not-italic leading-6 text-[#A9B8D9]">
                <span className="block font-medium text-white">
                  Contracting division
                </span>
                Istanbul, Republic of Türkiye
              </address>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-center text-[13px] leading-5 text-[#8A9BC2] sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <span>
            © 2010 PRITCO. Prioritize General Trading &amp; Contracting. All
            rights reserved.
          </span>
          <span>Turkey Contracting Division</span>
        </div>
      </div>
    </footer>
  );
}