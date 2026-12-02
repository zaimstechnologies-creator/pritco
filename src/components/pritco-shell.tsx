"use client";

import Image from "next/image";
import Link from "next/link";
import { ReactNode, useState } from "react";
import { FiMail, FiMapPin, FiMenu, FiPhone, FiX } from "react-icons/fi";
import pritcoLogo from "@/components/assets/images/Pritco logo.png";

type PritcoShellProps = {
  active?: "services" | "about" | "contact";
  children: ReactNode;
};

const navItems = [
  { label: "Home", href: "/", key: "home" },
  { label: "Contracting Services", href: "/services", key: "services" },
  { label: "About Us", href: "/about", key: "about" },
  { label: "Contact", href: "/contact", key: "contact" },
] as const;

export function PritcoShell({ active, children }: PritcoShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen min-w-0 bg-[#FAF8FD] font-[family-name:var(--font-alata)] text-[#1B1B1F] antialiased">
      <div className="bg-[#0B2553] text-[#D9E2FF]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <span className="flex items-center gap-1.5 text-[14px] leading-5">
            <FiMapPin className="size-4" aria-hidden="true" />
            Registered in Turkey — Industrial &amp; Civil Contracting
          </span>
          <div className="hidden items-center gap-6 tabular-nums sm:flex">
            <a href="tel:+902124001020" className="flex items-center gap-1.5 text-[14px] leading-5 hover:text-white">
              <FiPhone className="size-4" aria-hidden="true" />
              +90 212 400 10 20
            </a>
            <a href="mailto:info@pritco.com.tr" className="flex items-center gap-1.5 text-[14px] leading-5 hover:text-white">
              <FiMail className="size-4" aria-hidden="true" />
              info@pritco.com.tr
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-[#C5C6D0] bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="PRITCO Home" className="shrink-0">
            <Image src={pritcoLogo} alt="PRITCO" priority className="h-12 w-auto object-contain" />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={`py-2 text-[14px] transition-colors hover:text-[#BC0009] ${
                  active === item.key ? "font-semibold text-[#BC0009]" : "text-[#44464F]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/contact" className="hidden h-11 items-center justify-center rounded-sm bg-[#BC0009] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#E41F1B] sm:inline-flex">
              Request a Quote
            </Link>
            <button type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className="inline-flex size-10 items-center justify-center rounded-sm border border-[#C5C6D0] bg-white text-[#1B1B1F] lg:hidden">
              {menuOpen ? <FiX className="size-5" /> : <FiMenu className="size-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#C5C6D0] bg-white px-4 py-4 lg:hidden" aria-label="Mobile navigation">
            <div className="mx-auto flex max-w-7xl flex-col">
              {navItems.map((item) => (
                <Link key={item.key} href={item.href} onClick={() => setMenuOpen(false)} className={`py-2 text-[14px] ${active === item.key ? "text-[#BC0009]" : "text-[#1B1B1F]"}`}>
                  {item.label}
                </Link>
              ))}
              <Link href="/contact" onClick={() => setMenuOpen(false)} className="mt-2 inline-flex h-12 items-center justify-center rounded-sm bg-[#BC0009] px-5 text-[14px] text-white">
                Request a Quote
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main>{children}</main>

      <footer className="border-t border-[#757780] bg-[#001132] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="flex flex-col gap-3">
            <span className="text-[20px] leading-7 font-bold">PRITCO</span>
            <p className="text-[14px] leading-5 text-[#D9E2FF]">PRITCO – Trusted Globally. Building the Future with Excellence. Since 2010. Registered in Turkey with a dedicated focus on industrial and civil contracting.</p>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[16px] font-semibold">Contracting Services</h3>
            <ul className="flex flex-col gap-2 text-[14px] leading-5 text-[#D9E2FF]">
              <li><Link href="/services#construction" className="hover:text-white">Engineering &amp; Construction</Link></li>
              <li><Link href="/services#treatment" className="hover:text-white">Gas &amp; Water Treatment</Link></li>
              <li><Link href="/services#cathodic" className="hover:text-white">Cathodic Protection</Link></li>
              <li><Link href="/services#scada" className="hover:text-white">SCADA &amp; Automation</Link></li>
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[16px] font-semibold">Company</h3>
            <ul className="flex flex-col gap-2 text-[14px] leading-5 text-[#D9E2FF]">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white">Request a Quote</Link></li>
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[16px] font-semibold">Turkey Contracting Office</h3>
            <ul className="flex flex-col gap-2 text-[14px] leading-5 tabular-nums text-[#D9E2FF]">
              <li>Istanbul, Republic of Turkey</li>
              <li>+90 212 400 10 20</li>
              <li>info@pritco.com.tr</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#0B2553]">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-[14px] leading-5 text-[#D9E2FF] sm:flex-row sm:px-6 lg:px-8">
            <span>© 2026 PRITCO — Prioritize General Trading &amp; Contracting. All Rights Reserved.</span>
            <span>Turkey Contracting Division</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
