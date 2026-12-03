import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import pritcoLogo from "@/components/assets/images/pritco-logo.png";

const serviceLinks = [
  { label: "All services", href: "/services" },
  { label: "Concrete production", href: "/services#concrete" },
  { label: "Fleet register", href: "/services#fleet" },
  { label: "Defence supply", href: "/services#defence-supply" },
  { label: "Clients & projects", href: "/clients" },
  { label: "Orders & certificates", href: "/documents" },
];

const companyLinks = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Project locations", href: "/clients" },
  { label: "Certificates", href: "/documents" },
  { label: "Contact", href: "/contact" },
];

const columns = [
  { title: "Contracting services", links: serviceLinks },
  { title: "Company", links: companyLinks },
];

const font = "font-(family-name:--font-radio-canada)";
const heading = `${font} text-[11px] font-semibold uppercase tracking-widest text-[#9CAAC4]`;
const link =
  "text-sm leading-6 text-slate-200 transition-colors hover:text-[#E12D39] focus-visible:text-[#E12D39] focus-visible:outline-none";
export function PritcoFooter() {
  return (
    <footer className="border-t border-white/15 bg-[#040D1F] text-slate-200">
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-6 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <Link
            href="/"
            aria-label="PRITCO home"
            className="inline-flex w-fit items-center rounded-lg bg-white px-2.5 py-2"
          >
            <Image
              src={pritcoLogo}
              alt="PRITCO — Prioritize General Trading & Contracting"
              className="h-auto w-56 object-contain sm:w-64"
            />
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="tel:+97142940020"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/10 bg-[#0C2045] px-3.5 py-2 text-xs font-semibold tabular-nums text-white transition-colors hover:border-[#E12D39]/60"
            >
              <Phone
                className="size-4 text-[#E12D39]"
                aria-hidden="true"
              />
              <span>+971 4 294 0020</span>
            </Link>
            <Link
              href="mailto:info@pgtae.com"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/10 bg-[#0C2045] px-3.5 py-2 text-xs text-slate-200 transition-colors hover:border-[#E12D39]/60"
            >
              <Mail className="size-4 text-[#E12D39]" aria-hidden="true" />
              <span>info@pgtae.com</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg bg-[#E12D39] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#C81E2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E12D39]"
            >
              <span>Contact Dubai HQ</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 divide-y divide-white/10 md:grid-cols-2 md:divide-y-0 lg:grid-cols-12 lg:divide-x">
          <div className="flex flex-col justify-between gap-6 py-8 lg:col-span-3 lg:pr-8">
            <div className="flex flex-col gap-3">
              <span className="text-[11px] font-semibold tracking-widest text-[#E12D39] uppercase">
                Overview
              </span>
              <p className="max-w-[38ch] text-sm leading-relaxed text-slate-300">
                PRITCO is a trading and contracting company with its head
                office in Dubai. It was established in 2010 and works mainly
                for energy and construction projects in the United Arab
                Emirates, Iraq and Saudi Arabia.
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs tabular-nums text-slate-400">
              <span>Est. 2010</span>
              <span className="size-1 rounded-full bg-white/20" />
              <span>UAE · Iraq · KSA</span>
            </div>
          </div>

          {columns.map((col) => (
            <nav
              key={col.title}
              aria-label={col.title}
              className="py-8 lg:col-span-2 lg:px-6"
            >
              <h3 className={`${heading} mb-4`}>{col.title}</h3>
              <ul className="flex flex-col gap-2.5">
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

          <div className="grid grid-cols-1 gap-6 py-8 sm:grid-cols-2 md:col-span-2 lg:col-span-5 lg:py-8 lg:pl-8">
            <div className="flex flex-col gap-3">
              <h3 className={heading}>Dubai Head Office</h3>
              <address className="text-xs leading-relaxed text-slate-300 not-italic">
                Office AF11, First Floor, Block I-A, Samari Retail, Ras Al Khor
                Industrial Area 3, Dubai, United Arab Emirates
              </address>
              <div className="flex flex-col gap-1.5 pt-1 text-xs">
                <Link
                  href="tel:+97142940020"
                  className="font-semibold tabular-nums text-white transition-colors hover:text-[#E12D39]"
                >
                  +971 4 294 0020
                </Link>
                <Link
                  href="mailto:info@pgtae.com"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  info@pgtae.com
                </Link>
                <a
                  href="https://www.pgtae.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  www.pgtae.com
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className={heading}>International Desk</h3>
              <p className="text-xs leading-relaxed text-slate-400">
                Regional coordination &amp; global procurement inquiries.
              </p>
              <div className="flex flex-col gap-1.5 pt-1 text-xs">
                <Link
                  href="tel:+905528548384"
                  className="font-semibold tabular-nums text-white transition-colors hover:text-[#E12D39]"
                >
                  +90 552 854 83 84
                </Link>
                <Link
                  href="mailto:info@pritcoglobal.com"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  info@pritcoglobal.com
                </Link>
                <a
                  href="https://www.pritcoglobal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  www.pritcoglobal.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#031f4c]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs sm:px-8 lg:px-10">
          <div className="flex flex-col gap-2 text-slate-300 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-medium text-white">
              PRITCO Prioritize General Trading &amp; Contracting · Established
              2010
            </p>
            <p className="text-slate-400">
              Dubai head office · Work across the UAE, Iraq and Saudi Arabia
            </p>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-400/90">
            Some company-profile photographs and branded visuals are
            illustrative; project gallery images were supplied for PRITCO&apos;s
            website.
          </p>
        </div>
      </div>
    </footer>
  );
}
