"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { ease, gsap, MOTION_OK } from "@/components/motion/gsap";

const channels = [
  { label: "Head office phone", value: "+971 4 294 0020", href: "tel:+97142940020", copy: "+971 4 294 0020" },
  { label: "Email", value: "Info@pgtae.com", href: "mailto:Info@pgtae.com", copy: "Info@pgtae.com" },
  { label: "Website", value: "www.pgtae.com", href: "https://www.pgtae.com", copy: "https://www.pgtae.com", external: true },
] as const;

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const mark = useRef<HTMLSpanElement>(null);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    setCopied(true);
    if (window.matchMedia(MOTION_OK).matches && mark.current) {
      gsap.fromTo(mark.current, { scale: 1.6, rotation: -12, autoAlpha: 0 }, { scale: 1, rotation: 0, autoAlpha: 1, duration: 0.4, ease: ease.press });
    }
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-[4px] px-3 text-[14px] font-semibold text-primary ring-1 ring-primary/20 transition-[background-color,box-shadow,color] hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary active:scale-95"
    >
      {copied ? (
        <span ref={mark} className="inline-flex items-center gap-1.5 text-secondary in-hover:text-white">
          <Check aria-hidden="true" className="size-4" />
          Copied
        </span>
      ) : (
        <>
          <Copy aria-hidden="true" className="size-4" />
          Copy<span className="sr-only"> {label}</span>
        </>
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? `${label} copied` : ""}
      </span>
    </button>
  );
}

/**
 * Contact: the head office address set as a waybill label, with phone,
 * email and website beside it as large rows with copy buttons.
 */
export function ContactBoard() {
  return (
    <section id="head-office" aria-labelledby="office-heading" className="scroll-mt-24 py-24 sm:py-32">
      <div className="container-page grid grid-cols-12 gap-x-6 gap-y-14">
        {/* The label */}
        <div className="relative col-span-12 lg:col-span-6">
          <div data-file className="sheet relative overflow-visible">
            <div className="flex items-center justify-between gap-4 border-b-2 border-primary px-6 py-4 sm:px-8">
              <p className="field-label font-semibold text-primary">Prioritize General Trading LLC</p>
              <p className="field-label text-muted-foreground tabular-nums">Licence 725054</p>
            </div>
            <dl className="divide-y divide-primary/12">
              <div className="grid grid-cols-[4.5rem_1fr] gap-4 px-6 py-5 sm:px-8">
                <dt className="field-label pt-1 text-muted-foreground">To</dt>
                <dd>
                  <h2 id="office-heading" className="type-row text-primary">
                    PRITCO head office
                  </h2>
                </dd>
              </div>
              <div className="grid grid-cols-[4.5rem_1fr] gap-4 px-6 py-5 sm:px-8">
                <dt className="field-label pt-1 text-muted-foreground">Address</dt>
                <dd>
                  <address className="font-(family-name:--font-display) text-[clamp(1.3rem,2.2vw,1.75rem)] leading-[1.3] font-medium tracking-[-0.01em] text-primary not-italic [font-stretch:105%]">
                    Office AF11, First Floor, Block 1-A
                    <br />
                    Samari Retail
                    <br />
                    Ras Al Khor Industrial Area 3
                    <br />
                    Dubai, United Arab Emirates
                  </address>
                </dd>
              </div>
              <div className="grid grid-cols-[4.5rem_1fr] gap-4 px-6 py-5 sm:px-8">
                <dt className="field-label pt-0.5 text-muted-foreground">VAT TRN</dt>
                <dd className="text-[16px] font-medium text-primary tabular-nums">100290256500003</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Channels */}
        <div className="col-span-12 lg:col-span-6 lg:pl-6">
          <ul className="border-t border-primary/15">
            {channels.map((channel) => {
              const external = "external" in channel && channel.external;
              return (
                <li key={channel.label} className="flex items-center justify-between gap-4 border-b border-primary/15 py-6">
                  <a
                    href={channel.href}
                    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="group min-w-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
                  >
                    <span className="field-label block text-muted-foreground">{channel.label}</span>
                    <span className="mt-1 flex items-center gap-3 text-primary">
                      <span className="type-row roll break-all text-[clamp(1.4rem,2.6vw,2.2rem)]">
                        <span>{channel.value}</span>
                      </span>
                      <ArrowUpRight aria-hidden="true" className="size-6 shrink-0 text-secondary transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </a>
                  <CopyButton text={channel.copy} label={channel.label} />
                </li>
              );
            })}
          </ul>
          <a href="mailto:Info@pgtae.com" className="btn-ink mt-10">
            Email the head office
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
