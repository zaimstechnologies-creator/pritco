"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronRight, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import pritcoLogo from "@/components/assets/images/pritco-logo.png";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Operations", href: "/operations" },
  { label: "Clients", href: "/clients" },
  { label: "Orders & Certificates", href: "/documents" },
  { label: "Contact", href: "/contact" },
] as const;

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function PritcoHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Shadow under the bar once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the phone menu.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      {/* Contact strip */}
      <div className="bg-navy-deep text-white/75">
        <div className="container-page flex h-10 items-center justify-between gap-4 text-[13px]">
          <span className="flex min-w-0 items-center gap-2">
            <MapPin aria-hidden="true" className="size-3.5 shrink-0 text-secondary" />
            <span className="truncate">Head office: Ras Al Khor Industrial Area 3, Dubai, UAE</span>
          </span>
          <div className="hidden items-center gap-6 md:flex">
            <a
              href="tel:+97142940020"
              className="flex items-center gap-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Phone aria-hidden="true" className="size-3.5 text-secondary" />
              +971 4 294 0020
            </a>
            <span aria-hidden="true" className="h-4 w-px bg-white/20" />
            <a
              href="mailto:Info@pgtae.com"
              className="flex items-center gap-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Mail aria-hidden="true" className="size-3.5 text-secondary" />
              Info@pgtae.com
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 border-b bg-white transition-shadow duration-300 ${
          scrolled ? "border-transparent shadow-[0_10px_30px_-18px_rgb(11_37_83/0.45)]" : "border-border"
        }`}
      >
        <div className="container-page flex h-18 items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="PRITCO home"
            className="flex shrink-0 items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
          >
            <Image src={pritcoLogo} alt="" priority className="h-auto w-36 sm:w-40" />
          </Link>

          <nav aria-label="Main navigation" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => {
                const current = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={current ? "page" : undefined}
                      className={`relative inline-flex h-10 items-center rounded-md px-3.5 text-[15px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
                        current
                          ? "font-semibold text-primary"
                          : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
                      }`}
                    >
                      {item.label}
                      {current && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-3.5 bottom-1 h-0.5 rounded-full bg-secondary"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden h-11 items-center gap-2 rounded-md bg-secondary px-5 text-[14px] font-semibold text-white transition-[filter] duration-200 hover:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:inline-flex"
            >
              Request a quotation
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-md border text-primary transition-colors hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary xl:hidden"
            >
              {menuOpen ? (
                <X aria-hidden="true" className="size-5" />
              ) : (
                <Menu aria-hidden="true" className="size-5" />
              )}
            </button>
          </div>
        </div>

        {/* Phone and tablet menu */}
        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Main navigation"
            className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t bg-white xl:hidden"
          >
            <div className="container-page py-3">
              <ul className="divide-y">
                {navItems.map((item) => {
                  const current = isActive(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={current ? "page" : undefined}
                        className={`flex min-h-13 items-center justify-between gap-4 border-l-[3px] pr-1 pl-3 text-[16px] transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary ${
                          current
                            ? "border-secondary font-semibold text-primary"
                            : "border-transparent text-foreground hover:text-primary"
                        }`}
                      >
                        {item.label}
                        <ChevronRight aria-hidden="true" className="size-4 text-muted-foreground" />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-3 grid gap-2 border-t pt-4 pb-2 sm:grid-cols-2">
                <a
                  href="tel:+97142940020"
                  className="flex min-h-11 items-center gap-2.5 rounded-md bg-card px-3 text-[14px] text-primary ring-1 ring-border"
                >
                  <Phone aria-hidden="true" className="size-4 text-secondary" />
                  +971 4 294 0020
                </a>
                <a
                  href="mailto:Info@pgtae.com"
                  className="flex min-h-11 items-center gap-2.5 rounded-md bg-card px-3 text-[14px] text-primary ring-1 ring-border"
                >
                  <Mail aria-hidden="true" className="size-4 text-secondary" />
                  Info@pgtae.com
                </a>
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-secondary px-5 text-[15px] font-semibold text-white sm:hidden"
                >
                  Request a quotation
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
