"use client";

import { FormEvent, useState } from "react";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { HomeAnimations, MotionReveal } from "@/components/home/HomeAnimations";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <HomeAnimations>
      <main className="flex-1 bg-[#FAF8FD] text-[#122033]">
      <section className="bg-[#FAF8FD] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <MotionReveal className="max-w-2xl">
              <span className="text-[12px] font-semibold tracking-[0.12em] text-[#BC0009]">TENDERS &amp; PROJECT INQUIRIES</span>
              <h1 className="mt-3 text-[32px] leading-9.5 font-bold text-[#1B1B1F] sm:text-[52px] sm:leading-14.5">Request a Contracting Quote</h1>
              <p className="mt-5 text-[18px] leading-8 text-[#44464F]">
                Connect directly with PRITCO&apos;s Turkey engineering and procurement team for
                civil works, pipeline installation, treatment stations, cathodic protection,
                or SCADA tenders.
              </p>
            </MotionReveal>

            <form id="quote-form" onSubmit={handleSubmit} data-gsap-reveal className="mt-8 grid gap-5 rounded border border-[#C5C6D0] bg-white p-5 sm:grid-cols-2 sm:p-8">
              <label className="flex flex-col gap-2 text-[14px] font-semibold text-[#44464F]">
                Full Name
                <input name="name" required className="h-12 rounded-sm border border-[#C5C6D0] px-4 font-normal outline-none focus:border-[#0B2553] focus:ring-2 focus:ring-[#0B2553]/10" />
              </label>
              <label className="flex flex-col gap-2 text-[14px] font-semibold text-[#44464F]">
                Company Name
                <input name="company" className="h-12 rounded-sm border border-[#C5C6D0] px-4 font-normal outline-none focus:border-[#0B2553] focus:ring-2 focus:ring-[#0B2553]/10" />
              </label>
              <label className="flex flex-col gap-2 text-[14px] font-semibold text-[#44464F] sm:col-span-2">
                Business Email
                <input name="email" type="email" required className="h-12 rounded-sm border border-[#C5C6D0] px-4 font-normal outline-none focus:border-[#0B2553] focus:ring-2 focus:ring-[#0B2553]/10" />
              </label>
              <label className="flex flex-col gap-2 text-[14px] font-semibold text-[#44464F] sm:col-span-2">
                Contracting Division
                <select name="division" className="h-12 rounded-sm border border-[#C5C6D0] bg-white px-4 font-normal outline-none focus:border-[#0B2553]">
                  <option>Construction &amp; Pipeline Installation</option>
                  <option>Gas &amp; Water Treatment Stations</option>
                  <option>Cathodic Protection Systems</option>
                  <option>SCADA &amp; Control Automation</option>
                </select>
              </label>
              <label className="flex flex-col gap-2 text-[14px] font-semibold text-[#44464F] sm:col-span-2">
                Project Scope &amp; Location in Turkey
                <textarea name="scope" required rows={6} className="resize-y rounded-sm border border-[#C5C6D0] px-4 py-3 font-normal outline-none focus:border-[#0B2553] focus:ring-2 focus:ring-[#0B2553]/10" />
              </label>
              <div className="sm:col-span-2">
                <button type="submit" className="inline-flex h-12 items-center justify-center rounded-sm bg-[#BC0009] px-6 text-[14px] font-semibold text-white hover:bg-[#E41F1B]">
                  Send Contracting Inquiry
                </button>
                {submitted && (
                  <p id="form-status" className="mt-4 rounded-sm bg-[#15803D]/10 px-4 py-3 text-[14px] font-semibold text-[#15803D]">
                    Inquiry received. Our Istanbul engineering desk will respond within 24 hours.
                  </p>
                )}
              </div>
            </form>
          </div>

          <aside data-gsap-stagger className="lg:col-span-5">
            <div data-gsap-reveal className="rounded border border-[#C5C6D0] bg-white p-6 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none sm:p-8">
              <h2 className="text-[24px] font-semibold text-[#1B1B1F]">Turkey Contracting Headquarters</h2>
              <div className="mt-6 space-y-5 text-[14px] text-[#44464F]">
                <div className="flex gap-3"><FiMapPin className="mt-0.5 size-5 shrink-0 text-[#BC0009]" /><span>Istanbul, Republic of Turkey<br /><span className="text-[#757780]">(Registered Contracting Entity)</span></span></div>
                <a href="tel:+902124001020" className="flex gap-3 hover:text-[#BC0009]"><FiPhone className="mt-0.5 size-5 shrink-0 text-[#BC0009]" /><span>+90 212 400 10 20</span></a>
                <a href="mailto:info@pritco.com.tr" className="flex gap-3 hover:text-[#BC0009]"><FiMail className="mt-0.5 size-5 shrink-0 text-[#BC0009]" /><span>info@pritco.com.tr</span></a>
              </div>
            </div>
            <div data-gsap-reveal className="mt-6 rounded border border-[#C5C6D0] bg-[#F5F3F7] p-6 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none sm:p-8">
              <h2 className="text-[20px] font-semibold text-[#1B1B1F]">Global Affiliate Office (PGT)</h2>
              <p className="mt-4 text-[14px] leading-6 text-[#44464F]">Prioritize General Trading LLC Office AF11, First Floor, Block 1-A, Samari Retail, Ras Al Khor Industrial Area 3, Dubai, UAE.</p>
              <p className="mt-4 text-[14px] tabular-nums text-[#44464F]">+971 4 294 0020 • info@pgtae.com</p>
            </div>
          </aside>
        </div>
      </section>
      </main>
    </HomeAnimations>
  );
}
