"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  FiActivity,
  FiDroplet,
  FiShield,
  FiTool,
} from "react-icons/fi";
import pipelineImage from "@/components/assets/images/pipeline.jpg";
import treatmentImage from "@/components/assets/images/treatment.jpg";
import weldingImage from "@/components/assets/images/pritco-hero.jpg";
import industrialPlantImage from "@/components/assets/images/hero.jpg";
import { HomeAnimations, MotionReveal } from "@/components/home/HomeAnimations";

const serviceTabs = [
  { id: "construction", label: "Construction & Installation", icon: FiTool },
  { id: "treatment", label: "Gas & Water Treatment", icon: FiDroplet },
  { id: "cathodic", label: "Cathodic Protection", icon: FiShield },
  { id: "scada", label: "SCADA Systems", icon: FiActivity },
] as const;

type ServiceId = (typeof serviceTabs)[number]["id"];

type ServicePanelData = {
  image: typeof pipelineImage;
  imageAlt: string;
  kicker: string;
  title: string;
  description: string;
  items: [string, string][];
};

const servicePanels: Record<ServiceId, ServicePanelData> = {
  construction: {
    image: pipelineImage,
    imageAlt: "Pipeline installation and civil works at an industrial site",
    kicker: "CIVIL & PIPELINE DIVISION",
    title: "Construction & Installation",
    description:
      "At PRITCO, we prioritize quality, safety, and technical compliance in every civil and mechanical installation project across Turkey.",
    items: [
      ["Site Preparation & Civil Works", "Grading, excavation, trenching, backfilling, and structural concrete protection."],
      ["Welding & NDT Inspection", "Certified pipeline welding with radiographic and ultrasonic non-destructive testing."],
      ["Pipeline Installation", "High-pressure transmission, tie-ins, hydrotesting, and right-of-way restoration."],
      ["Commissioning & Handover", "Scope adherence, pre-commissioning checks, and complete as-built documentation."],
    ],
  },
  treatment: {
    image: treatmentImage,
    imageAlt: "Industrial process facility and pipeline infrastructure",
    kicker: "PROCESS CONTRACTING",
    title: "Gas & Water Treatment",
    description:
      "Comprehensive engineering, construction, and installation of gas treatment units and industrial water purification systems.",
    items: [
      ["Dehydration Gas Stations", "Turnkey civil and mechanical construction for gas impurity removal and optimization."],
      ["Pigging, Pumping & Injection", "Installation of launcher/receiver stations, slug catchers, and high-pressure manifolds."],
      ["Industrial Water Treatment", "Clean process water and municipal supply plants engineered for continuous operation."],
      ["Wastewater Treatment Units", "Biological and chemical effluent treatment facilities compliant with Turkish environmental codes."],
    ],
  },
  cathodic: {
    image: weldingImage,
    imageAlt: "Industrial construction and engineering works",
    kicker: "CORROSION DEFENSE",
    title: "Cathodic Protection",
    description:
      "Cost-effective, turnkey cathodic protection systems safeguarding critical pipelines, process plants, and storage tanks.",
    items: [
      ["Impressed Current (ICCP)", "Rectifier stations, deep anode groundbeds, and full pipeline survey interpretation."],
      ["Sacrificial Anode Systems", "Galvanic anode design and installation for buried pipelines and marine structures."],
      ["Hazardous Environment CP", "ATEX-compliant protection for tank farms, refineries, and petrochemical terminals."],
      ["Evaluation & Retrofit", "Terrain conductivity surveys, commissioning, and ongoing integrity monitoring."],
    ],
  },
  scada: {
    image: industrialPlantImage,
    imageAlt: "Industrial control and infrastructure at night",
    kicker: "AUTOMATION & TELEMETRY",
    title: "SCADA & Control Systems",
    description:
      "Supervisory Control and Data Acquisition solutions engineered for petrochemical, pipeline, and industrial water operations.",
    items: [
      ["Tank Management & Blending", "Real-time level gauging, custody transfer telemetry, and automated blending control."],
      ["DCS & System Integration", "Unified Distributed Control System architecture and multi-site RTU communications."],
      ["Water & Wastewater SCADA", "Remote pump station control, flow optimization, and automated alarm dispatch."],
      ["Asset Reliability & Historian", "Enterprise historian reporting and predictive equipment condition monitoring."],
    ],
  },
};

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState<ServiceId>("construction");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activePanel = servicePanels[activeTab];

  useEffect(() => {
    function syncTabFromHash() {
      const requestedTab = serviceTabs.find(
        (tab) => tab.id === window.location.hash.slice(1),
      );
      if (requestedTab) setActiveTab(requestedTab.id);
    }

    syncTabFromHash();
    window.addEventListener("hashchange", syncTabFromHash);
    return () => window.removeEventListener("hashchange", syncTabFromHash);
  }, []);

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | undefined;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % serviceTabs.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + serviceTabs.length) % serviceTabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = serviceTabs.length - 1;
    }

    if (nextIndex !== undefined) {
      event.preventDefault();
      const nextTab = serviceTabs[nextIndex];
      setActiveTab(nextTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <HomeAnimations>
      <main className="flex-1 bg-[#FAF8FD] text-[#122033]">
      <section className="bg-[#001132] py-14 text-white sm:py-16">
        <MotionReveal className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:px-6 lg:px-8">
          <span className="text-[12px] font-semibold tracking-[0.08em] text-[#D9E2FF]">
            PRITCO TURKEY • CONTRACTING DIVISIONS
          </span>
          <h1 className="text-[32px] leading-[38px] font-bold tracking-[-0.5px] text-balance sm:text-[52px] sm:leading-[58px] sm:tracking-[-1px]">
            Specialized Contracting Capabilities
          </h1>
          <p className="max-w-prose text-[18px] leading-7 text-[#D9E2FF]">
            Full-lifecycle engineering, construction, treatment plant installation,
            corrosion protection, and SCADA control systems delivered to international
            standards.
          </p>
        </MotionReveal>
      </section>

      <section className="bg-[#FAF8FD] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8">
            <div
              role="tablist"
              aria-label="Contracting divisions"
              data-gsap-stagger
              className="flex flex-wrap gap-2 border-b border-[#C5C6D0] pb-4"
            >
              {serviceTabs.map((tab, index) => {
                const Icon = tab.icon;
                const selected = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    ref={(element) => {
                      tabRefs.current[index] = element;
                    }}
                    data-gsap-reveal
                    id={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`panel-${tab.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-sm px-4 py-2.5 text-left text-[14px] transition-[color,background-color,transform] duration-300 hover:-translate-y-0.5 motion-reduce:transition-none ${
                      selected
                        ? "bg-[#001132] text-white"
                        : "bg-[#EFEDF2] text-[#44464F] hover:bg-[#E9E7EC]"
                    }`}
                  >
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <MotionReveal key={activeTab}>
              <div
                id={`panel-${activeTab}`}
                role="tabpanel"
                aria-labelledby={activeTab}
                tabIndex={0}
                className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
              >
                <article className="group overflow-hidden rounded border border-[#C5C6D0] bg-white lg:col-span-5">
                  <div className="relative h-72 bg-[#EFEDF2]">
                    <Image
                      src={activePanel.image}
                      alt={activePanel.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex flex-col gap-2 p-6">
                    <span className="text-[12px] font-semibold tracking-[0.08em] text-[#BC0009]">
                      {activePanel.kicker}
                    </span>
                    <h2 className="text-[24px] leading-8 font-semibold text-[#1B1B1F]">
                      {activePanel.title}
                    </h2>
                    <p className="text-[16px] leading-6 text-[#44464F]">
                      {activePanel.description}
                    </p>
                  </div>
                </article>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                  {activePanel.items.map(([title, description]) => (
                    <article
                      key={title}
                      className="flex flex-col gap-1.5 rounded border border-[#C5C6D0] bg-white p-5 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-[#9a9588] hover:shadow-md motion-reduce:transition-none"
                    >
                      <h3 className="text-[16px] leading-6 font-semibold text-[#0B2553]">
                        {title}
                      </h3>
                      <p className="text-[14px] leading-5 text-[#44464F]">
                        {description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </MotionReveal>
            </div>
          </div>
      </section>
      </main>
    </HomeAnimations>
  );
}
