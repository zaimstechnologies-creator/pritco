import Image from "next/image";
import Link from "next/link";
import { FiGlobe, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import pritcoLogo from "@/components/assets/images/pritco-logo.png";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About PRITCO", href: "/about" },
      { label: "Clients & projects", href: "/clients" },
      { label: "Orders & certificates", href: "/documents" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "All services", href: "/services" },
      { label: "Concrete production", href: "/operations#concrete" },
      { label: "Fleet register", href: "/operations#fleet" },
      { label: "Defence supply", href: "/services#defence-supply" },
    ],
  },
] as const;


const linkClass =
  "inline-flex min-h-9 items-center text-[15px] text-white/75 transition-colors duration-200 hover:text-white";

export function PritcoFooter() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="container-page">
        <div className="grid gap-12 py-14 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="PRITCO home"
              className="inline-flex rounded-sm bg-white px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Image src={pritcoLogo} alt="" sizes="208px" className="h-auto w-48 sm:w-52" />
            </Link>
            <p className="mt-6 font-(family-name:--font-display) text-lg leading-snug font-medium">
              Trusted Globally. Building the Future with Excellence.
            </p>
            <p className="mt-3 max-w-sm text-[15px] leading-7 text-white/65">
              Trading and contracting for energy and construction projects in the
              United Arab Emirates, Iraq and Saudi Arabia, since 2010.
            </p>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-3">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="text-[15px] font-semibold text-white">{col.title}</h3>
                <span aria-hidden="true" className="mt-2 block h-0.5 w-6 bg-secondary" />
                <ul className="mt-4 flex flex-col gap-1">
                  {col.links.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={linkClass}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Offices */}
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-5">
            <div>
              <h3 className="text-[15px] font-semibold text-white">Head office, Dubai</h3>
              <span aria-hidden="true" className="mt-2 block h-0.5 w-6 bg-secondary" />
              <address className="mt-4 flex gap-2.5 text-[15px] leading-7 text-white/75 not-italic">
                <FiMapPin className="mt-1 size-4 shrink-0 text-white/50" aria-hidden="true" />
                Office AF11, First Floor, Block 1-A, Samari Retail, Ras Al Khor
                Industrial Area 3, Dubai, United Arab Emirates
              </address>
              <ul className="mt-3 flex flex-col gap-1">
                <li>
                  <a href="tel:+97142940020" className={`${linkClass} gap-2.5 tabular-nums`}>
                    <FiPhone className="size-4 text-white/50" aria-hidden="true" />
                    +971 4 294 0020
                  </a>
                </li>
                <li>
                  <a href="mailto:Info@pgtae.com" className={`${linkClass} gap-2.5`}>
                    <FiMail className="size-4 text-white/50" aria-hidden="true" />
                    Info@pgtae.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.pgtae.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkClass} gap-2.5`}
                  >
                    <FiGlobe className="size-4 text-white/50" aria-hidden="true" />
                    www.pgtae.com
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[15px] font-semibold text-white">Also</h3>
              <span aria-hidden="true" className="mt-2 block h-0.5 w-6 bg-secondary" />
              <p className="mt-4 text-[15px] leading-7 text-white/75">
                PRITCO also works in Turkey, Iraq, Saudi Arabia, China, Japan, Korea,
                Canada and Pakistan.
              </p>
              <ul className="mt-3 flex flex-col gap-1">
                <li>
                  <a href="tel:+905528548384" className={`${linkClass} gap-2.5 tabular-nums`}>
                    <FiPhone className="size-4 text-white/50" aria-hidden="true" />
                    +90 552 854 83 84
                  </a>
                </li>
                <li>
                  <a href="mailto:info@pritcoglobal.com" className={`${linkClass} gap-2.5`}>
                    <FiMail className="size-4 text-white/50" aria-hidden="true" />
                    info@pritcoglobal.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.pritcoglobal.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkClass} gap-2.5`}
                  >
                    <FiGlobe className="size-4 text-white/50" aria-hidden="true" />
                    www.pritcoglobal.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
