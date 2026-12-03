"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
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

const logos = [
  profile12,
  profile13,
  profile14,
  profile15,
  profile16,
  profile17,
  profile18,
  profile19,
  profile20,
  profile21,
  profile22,
  profile23,
  profile24,
  profile25,
];

export function CompanyLogoCarousel() {
  const [offset, setOffset] = useState(0);
  useEffect(() => { const timer = window.setInterval(() => setOffset((value) => (value + 1) % logos.length), 2800); return () => window.clearInterval(timer); }, []);
  const visible = Array.from({ length: 5 }, (_, index) => logos[(offset + index) % logos.length]);
  return <div className="mt-7"><div className="grid grid-cols-2 gap-px border border-[#d6d2c8] bg-[#d6d2c8] sm:grid-cols-3 lg:grid-cols-5">{visible.map((logo) => <div key={logo.src} className="flex min-h-32 items-center justify-center bg-white p-5"><Image src={logo} alt="Client logo reproduced from PRITCO company profile" width={262} height={150} className="h-auto max-h-18 w-full object-contain" /></div>)}</div><div className="mt-4 flex justify-center gap-1.5" aria-label="Company logo carousel progress">{logos.map((logo, index) => <span key={logo.src} className={`h-1.5 rounded-full transition-all ${index === offset ? "w-5 bg-[#cf342d]" : "w-1.5 bg-[#c5c6d0]"}`} />)}</div></div>;
}
