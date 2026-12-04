"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import Image from "next/image";
import profile12 from "@/components/assets/images/logos/profile-12.png";
import profile13 from "@/components/assets/images/logos/profile-13.png";
import profile14 from "@/components/assets/images/logos/profile-14.png";
import profile15 from "@/components/assets/images/logos/profile-15.png";
import profile16 from "@/components/assets/images/logos/profile-16.png";
import profile17 from "@/components/assets/images/logos/profile-17.png";
import profile18 from "@/components/assets/images/logos/profile-18.png";
import profile19 from "@/components/assets/images/logos/profile-19.png";
import profile20 from "@/components/assets/images/logos/profile-20.png";
import profile21 from "@/components/assets/images/logos/profile-21.png";
import profile22 from "@/components/assets/images/logos/profile-22.png";
import profile23 from "@/components/assets/images/logos/profile-23.png";
import profile24 from "@/components/assets/images/logos/profile-24.png";
import profile25 from "@/components/assets/images/logos/profile-25.png";

/** Same order as the client logos page of the company profile. */
const logos = [
  [profile12, "Halliburton"],
  [profile13, "Gazprom"],
  [profile14, "Fluor"],
  [profile15, "Schlumberger"],
  [profile16, "OilServ"],
  [profile17, "ExxonMobil"],
  [profile18, "ALMCO"],
  [profile19, "PetroChina"],
  [profile20, "Eni"],
  [profile21, "Daewoo E&C"],
  [profile22, "Hyundai Engineering & Construction"],
  [profile23, "Shell"],
  [profile24, "Lukoil"],
  [profile25, "Samsung Engineering"],
] as const;

function LogoRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-4 pr-4">
      {logos.map(([logo, name]) => (
        <li
          key={name}
          className="surface flex h-24 w-44 shrink-0 items-center justify-center px-5 sm:h-28 sm:w-52"
        >
          <Image
            src={logo}
            alt={hidden ? "" : name}
            width={262}
            height={150}
            sizes="208px"
            className="h-auto max-h-16 w-full object-contain"
          />
        </li>
      ))}
    </ul>
  );
}

/** Client logos section: heading and note from the company profile,
    with logos sliding in a loop. Hover, keyboard focus or the button pauses it. */
export function CompanyLogoCarousel() {
  const [paused, setPaused] = useState(false);

  return (
    <div aria-labelledby="client-logos-heading" role="region">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <h3
            id="client-logos-heading"
            className="type-h3 text-primary sm:text-[1.75rem]"
          >
            Client logos
          </h3>
          <p className="mt-2 text-[15px] leading-7 text-muted-foreground">
            Reproduced as provided by PRITCO and shown for identification only.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className="btn btn-outline min-h-11 shrink-0 cursor-pointer self-start px-4 text-sm sm:self-auto"
        >
          {paused ? (
            <Play aria-hidden="true" className="size-4" />
          ) : (
            <Pause aria-hidden="true" className="size-4" />
          )}
          {paused ? "Play logos" : "Pause logos"}
        </button>
      </div>

      <div data-paused={paused} className="logo-marquee mt-6 overflow-hidden py-1">
        <div className="logo-marquee-track flex w-max">
          <LogoRow />
          <LogoRow hidden />
        </div>
      </div>

      <p className="mt-4 text-[13px] leading-5 text-muted-foreground">
        Samsung Engineering is a different company from Samsung C&amp;T, whose purchase
        order is shown on the orders and certificates page.
      </p>
    </div>
  );
}
