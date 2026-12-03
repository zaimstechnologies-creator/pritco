"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import profile12 from "@/components/assets/images/profile/profile-12.jpg";
import profile13 from "@/components/assets/images/profile/profile-13.jpg";
import profile14 from "@/components/assets/images/profile/profile-14.jpg";
import profile15 from "@/components/assets/images/profile/profile-15.jpg";
import profile16 from "@/components/assets/images/profile/profile-16.jpg";
import profile17 from "@/components/assets/images/profile/profile-17.jpg";
import profile18 from "@/components/assets/images/profile/profile-18.jpg";
import profile19 from "@/components/assets/images/profile/profile-19.jpg";
import profile20 from "@/components/assets/images/profile/profile-20.jpg";
import profile21 from "@/components/assets/images/profile/profile-21.jpg";
import profile22 from "@/components/assets/images/profile/profile-22.jpg";
import profile23 from "@/components/assets/images/profile/profile-23.jpg";
import profile24 from "@/components/assets/images/profile/profile-24.jpg";
import profile25 from "@/components/assets/images/profile/profile-25.jpg";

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
