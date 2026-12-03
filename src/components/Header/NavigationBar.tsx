"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FiMail, FiMapPin, FiMenu, FiPhone, FiX } from "react-icons/fi";
import pritcoLogo from "@/components/assets/images/pritco-logo-wordmark.png";

const navItems = [
  { label: "Home", href: "/", key: "home" },
  { label: "About", href: "/about", key: "about" },
  { label: "Services", href: "/services", key: "services" },
  { label: "Operations", href: "/operations", key: "operations" },
  { label: "Documents", href: "/documents", key: "documents" },
  { label: "Clients", href: "/clients", key: "clients" },
  { label: "Contact", href: "/contact", key: "contact" },
] as const;

export function PritcoHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const active = navItems.find((item) => item.href === pathname)?.key;

  return (
    <>
      <div className="bg-[#0B2553] text-[#D9E2FF]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <span className="flex items-center gap-1.5 text-[14px] leading-5">
            <FiMapPin className="size-4" aria-hidden="true" />
            Head office · Dubai, United Arab Emirates
          </span>
          <div className="hidden items-center gap-6 tabular-nums sm:flex">
            <a
              href="tel:+97142940020"
              className="flex items-center gap-1.5 text-[14px] leading-5 transition-colors hover:text-white"
            >
              <FiPhone className="size-4" aria-hidden="true" />
              +971 4 294 0020
            </a>
            <a
              href="mailto:Info@pgtae.com"
              className="flex items-center gap-1.5 text-[14px] leading-5 transition-colors hover:text-white"
            >
              <FiMail className="size-4" aria-hidden="true" />
              Info@pgtae.com
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-[#C5C6D0] bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="PRITCO Home"
            className="flex shrink-0 flex-col items-center"
          >
            <Image
              src={pritcoLogo}
              alt=""
              priority
              className="h-10 w-auto object-contain"
            />
            <span className="whitespace-nowrap text-[9px] leading-3 font-semibold tracking-[0.035em] text-[#535C6B]">
              Prioritize General Trading &amp; Contracting
            </span>
          </Link>

          <nav
            className="hidden items-center gap-8 border-0 outline-none lg:flex"
            aria-label="Main navigation"
          >
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active === item.key ? "page" : undefined}
                className={`relative inline-flex h-10 items-center rounded-sm text-[14px] transition-colors hover:text-[#BC0009] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BC0009] ${
                  active === item.key
                    ? "font-semibold text-[#BC0009]"
                    : "text-[#44464F]"
                }`}
              >
                {item.label}
                {active === item.key && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-0 h-0.75 w-full rounded-full bg-[#BC0009]"
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden h-11 items-center justify-center rounded-sm bg-[#BC0009] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#E41F1B] sm:inline-flex"
            >
              Request a quotation
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex size-10 items-center justify-center rounded-sm border border-[#C5C6D0] bg-white text-[#1B1B1F] lg:hidden"
            >
              {menuOpen ? <FiX className="size-5" /> : <FiMenu className="size-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            className="border-t border-[#C5C6D0] bg-white px-4 py-4 lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto flex max-w-7xl flex-col">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active === item.key ? "page" : undefined}
                  className={`relative inline-flex w-fit items-center py-2 text-[14px] ${
                    active === item.key
                      ? "font-semibold text-[#BC0009]"
                      : "text-[#1B1B1F]"
                  }`}
                >
                  {item.label}
                  {active === item.key && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-0 h-0.5 w-full rounded-full bg-[#BC0009]"
                    />
                  )}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex h-12 items-center justify-center rounded-sm bg-[#BC0009] px-5 text-[14px] text-white"
              >
                Request a quotation
              </Link>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
