import Image from "next/image";
import Link from "next/link";
import constructionImage from "@/components/assets/images/pipeline.jpg";
import treatmentImage from "@/components/assets/images/treatment.jpg";
import heroImage from "@/components/assets/images/hero.jpg";
import cathodicImage from "@/components/assets/images/cathodic-protection-unsplash.jpg";
import scadaImage from "@/components/assets/images/scada-control-room-unsplash.jpg";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiCheckCircle,
  FiClipboard,
  FiLayers,
  FiTool,
} from "react-icons/fi";
import { HomeAnimations, MotionReveal } from "@/components/home/HomeAnimations";

const services = [
  {
    index: "01",
    title: "Construction & installation",
    subtitle: "Civil works · welding · pipelines",
    description:
      "From first trench to final weld: site preparation, pipeline installation, NDT inspection, and commissioning support.",
    image: constructionImage,
    imageAlt: "Crews guide a large steel pipeline into an open trench",
    detail: "FIELD-READY TEAMS",
  },
  {
    index: "02",
    title: "Gas & water treatment",
    subtitle: "Process units · pumping stations",
    description:
      "Dehydration stations, slug catchers, pigging and injection systems, and industrial wastewater treatment.",
    image: treatmentImage,
    imageAlt: "Workers assembling steel reinforcement at an industrial construction site",
    detail: "TURNKEY PROCESS",
  },
  {
    index: "03",
    title: "Cathodic protection",
    subtitle: "Corrosion defense · asset integrity",
    description:
      "Survey-led impressed current and sacrificial anode systems, engineered to protect critical assets for the long run.",
    image: cathodicImage,
    imageAlt: "Steel pipework and process equipment at a petrochemical facility",
    detail: "BUILT FOR LONGEVITY",
  },
  {
    index: "04",
    title: "SCADA & control systems",
    subtitle: "Automation · DCS · telemetry",
    description:
      "Practical automation and monitoring for water, wastewater, storage, blending, and industrial process systems.",
    image: scadaImage,
    imageAlt: "An operator monitoring multiple system displays in a control room",
    detail: "CONNECTED OPERATIONS",
  },
];

const processSteps = [
  {
    icon: FiClipboard,
    title: "Evaluate",
    description: "We listen, visit the site, and define the scope down to the detail.",
  },
  {
    icon: FiLayers,
    title: "Engineer",
    description: "A clear technical plan, materials schedule, and safety framework.",
  },
  {
    icon: FiTool,
    title: "Deliver",
    description: "Disciplined field execution, welding, inspection, and installation.",
  },
  {
    icon: FiCheckCircle,
    title: "Commission",
    description: "Tested systems, as-built records, and a considered handover.",
  },
];

const credentials = [
  { value: "2010", label: "Established in Turkey" },
  { value: "04", label: "Specialist divisions" },
  { value: "360°", label: "Project delivery" },
  { value: "HSE", label: "Built into every stage" },
];

export default function Home() {
  return (
    <HomeAnimations>
      <main id="top" className="overflow-hidden bg-[#f5f3ee] text-[#122033]">
        <section className="relative isolate min-h-160 overflow-hidden bg-[#09182b] text-white sm:min-h-172.5">
          <div className="absolute inset-0 -z-20">
            <Image
              src={heroImage}
              alt="A suspension bridge spanning an industrial waterfront at dusk"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-55"
            />
          </div>
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,24,43,.68)_0%,rgba(9,24,43,.64)_24%,rgba(9,24,43,.48)_56%,rgba(9,24,43,.16)_100%)]" />
          <div className="absolute inset-0 -z-10 opacity-[0.16] industrial-grid" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-linear-to-t from-[#09182b] to-transparent" />

          <div className="mx-auto flex min-h-160 max-w-7xl flex-col justify-between px-5 pb-6 pt-14 sm:min-h-172.5 sm:px-8 sm:pb-8 sm:pt-20 lg:px-12">
            <div className="grid flex-1 items-center gap-8 md:grid-cols-[minmax(0,1.05fr)_minmax(240px,.95fr)] lg:grid-cols-[minmax(0,1.1fr)_minmax(300px,.9fr)] lg:gap-12">
              <MotionReveal className="max-w-170">
                <h1 className="font-(family-name:--font-radio-canada) text-[clamp(2.6rem,13vw,3.35rem)] leading-[0.96] font-semibold tracking-[-0.06em] text-white sm:text-[clamp(3.5rem,7vw,5rem)] sm:leading-[0.93] lg:text-[clamp(4rem,5.4vw,5.5rem)] lg:leading-[0.94]">
                  The work
                  <br />
                  beneath
                  <br />
                  what&apos;s next.
                </h1>
                <p className="mt-5 max-w-125 text-[15px] leading-[1.7] text-white/75 sm:mt-6 sm:text-[17px] lg:text-[18px]">
                  We build the essential systems that keep industries moving from
                  first groundworks to the moment a project is ready to run.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
                  <Link
                    href="/contact"
                    className="group inline-flex min-h-12 items-center gap-5 bg-[#cf342d] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#e34d43] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:min-h-13 sm:gap-7 sm:px-5 sm:text-[13px]"
                  >
                    Start a conversation
                    <FiArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex min-h-12 items-center gap-2.5 border border-white/35 px-4 text-[12px] font-medium text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:min-h-13 sm:gap-3 sm:px-5 sm:text-[13px]"
                  >
                    Explore our capabilities
                  </Link>
                </div>
              </MotionReveal>

              <figure className="relative hidden h-90 overflow-hidden border border-white/25 bg-[#18283a] md:block lg:h-105">
                <Image
                  src={constructionImage}
                  alt="PRITCO field crew installing a pipeline at an industrial site"
                  fill
                  sizes="(max-width: 1024px) 40vw, 480px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#09182b]/95 via-[#09182b]/15 to-[#09182b]/20" />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-5">
                  <span className="inline-flex items-center gap-2 border border-white/30 bg-[#09182b]/60 px-3 py-2 text-[9px] font-semibold tracking-[0.15em] text-white backdrop-blur-sm">
                    <span className="size-1.5 rounded-full bg-[#e3493e]" />
                    FIELD EXECUTION
                  </span>
                  <span className="border border-white/30 bg-[#09182b]/60 px-2.5 py-2 text-[8px] font-semibold tracking-[0.12em] text-white/90 backdrop-blur-sm">
                    04 SPECIALIST DIVISIONS
                  </span>
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 border-l-2 border-[#e7a18d] p-4 sm:p-5">
                  <p className="text-[9px] font-semibold tracking-[0.17em] text-white/70">
                    PIPELINE SYSTEMS
                  </p>
                  <p className="mt-1 font-(family-name:--font-radio-canada) text-[19px] leading-tight font-medium text-white sm:text-[22px]">
                    Built in the field.
                  </p>
                </figcaption>
              </figure>
            </div>

            <div className="mt-8 flex items-end justify-between border-t border-white/25 pt-4">
              <p className="text-[10px] font-medium tracking-[0.18em] text-white/55">
                ENGINEERING WITH INTENTION
              </p>
              <a
                href="#capabilities"
                className="group inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.12em] text-white/80"
              >
                SCROLL TO EXPLORE
                <span className="flex size-8 items-center justify-center rounded-full border border-white/35 transition-colors group-hover:bg-white group-hover:text-[#09182b]">
                  <FiArrowDown className="size-3.5" />
                </span>
              </a>
            </div>
          </div>
        </section>

        <section aria-label="PRITCO credentials" className="bg-[#eae7df]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-[#c9c4b8] px-5 sm:grid-cols-4 sm:divide-y-0 sm:px-8 lg:px-12">
            {credentials.map((item) => (
              <div
                key={item.value}
                data-gsap-reveal
                className="flex min-h-31.5 flex-col justify-center px-4 py-6 first:pl-0 sm:min-h-36.5 sm:px-7"
              >
                <span className="font-(family-name:--font-radio-canada) text-[30px] leading-none font-semibold tracking-tighter text-[#122033] sm:text-[36px]">
                  {item.value}
                </span>
                <span className="mt-2 text-[11px] leading-4 text-[#62645f] sm:text-[12px]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section id="capabilities" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="mb-10 grid gap-5 md:grid-cols-[1fr_auto] md:items-end lg:mb-12 lg:gap-8">
              <div className="max-w-175">
                <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#b32f2b]">
                  CAPABILITIES / 01-04
                </p>
                <h2 className="font-(family-name:--font-radio-canada) text-[clamp(2rem,3.7vw,3.25rem)] leading-[1.04] font-semibold tracking-[-0.045em] text-[#122033]">
                  Grounded in detail.
                  <br />
                  Ready for what&apos;s next.
                </h2>
              </div>
              <p className="max-w-83.75 text-[13px] leading-[1.7] text-[#62645f] sm:text-[14px] md:pb-1">
                One accountable partner for the infrastructure, process, and
                systems behind essential operations.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {services.map((service) => {
                return (
                  <article
                    key={service.index}
                    data-gsap-reveal
                    className="group flex min-h-95 flex-col overflow-hidden border border-[#d6d2c8] bg-[#fbfaf7] transition-colors hover:border-[#9a9588]"
                  >
                    <div className="relative h-48 overflow-hidden bg-[#dedbd2] sm:h-52">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                      />
                      <span className="absolute left-4 top-4 bg-[#f5f3ee] px-2.5 py-1.5 text-[9px] font-bold tracking-[0.16em] text-[#122033]">
                        {service.detail}
                      </span>
                      <span className="absolute bottom-4 right-4 font-(family-name:--font-radio-canada) text-[14px] font-medium text-white drop-shadow">
                        {service.index}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between gap-5 p-4 sm:p-5">
                      <div>
                        <p className="text-[9px] font-semibold tracking-[0.12em] text-[#b32f2b] sm:text-[10px]">
                          {service.subtitle}
                        </p>
                        <h3 className="mt-2 font-(family-name:--font-radio-canada) text-[21px] leading-tight font-semibold tracking-[-0.03em] text-[#122033] sm:text-[24px]">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 max-w-145 text-[12px] leading-[1.7] text-[#62645f] sm:text-[13px]">
                          {service.description}
                        </p>
                      </div>
                      <Link
                        href="/services"
                        aria-label={`Explore ${service.title}`}
                        className="inline-flex w-fit items-center gap-2 text-[11px] font-semibold tracking-[0.06em] text-[#122033] transition-colors hover:text-[#b32f2b]"
                      >
                        EXPLORE SCOPE
                        <FiArrowUpRight aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="approach" className="scroll-mt-24 bg-[#0c1b2e] py-16 text-white sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div data-gsap-reveal>
                <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#e7a18d]">
                  A CLEAR PATH FROM PLAN TO PERFORMANCE
                </p>
                <h2 className="font-(family-name:--font-radio-canada) text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.04] font-semibold tracking-[-0.045em]">
                  Every detail has
                  <br />
                  its place.
                </h2>
                <p className="mt-4 max-w-105 text-[13px] leading-[1.7] text-white/65 sm:text-[14px]">
                  A considered process keeps people safe, decisions clear, and
                  complex work moving in the right direction.
                </p>
                <Link
                  href="/about"
                  className="mt-8 inline-flex items-center gap-3 border-b border-white/35 pb-2 text-[11px] font-semibold tracking-[0.11em] text-white transition-colors hover:border-[#e7a18d] hover:text-[#e7a18d]"
                >
                  GET TO KNOW PRITCO
                  <FiArrowUpRight aria-hidden="true" />
                </Link>
              </div>

              <div className="grid gap-0 sm:grid-cols-2">
                {processSteps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <article
                      key={step.title}
                      data-gsap-reveal
                      className="border-t border-white/20 py-5 sm:px-5 sm:py-6 odd:sm:pl-0 even:sm:border-l even:sm:pl-6"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-(family-name:--font-radio-canada) text-[13px] tracking-widest text-[#e7a18d]">
                          0{index + 1}
                        </span>
                        <Icon className="size-4.5 text-white/65" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 font-(family-name:--font-radio-canada) text-[20px] font-medium tracking-[-0.03em] sm:text-[22px]">
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-65 text-[12px] leading-[1.6] text-white/60">
                        {step.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="relative overflow-hidden bg-[#cf342d] text-white">
          <div className="absolute -right-20 -top-32 size-90 rounded-full border border-white/15 sm:size-125" />
          <div className="absolute -right-4 -top-16 size-65 rounded-full border border-white/15 sm:size-100" />
          <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-12">
            <MotionReveal className="max-w-180">
              <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-white/75">
                YOUR NEXT PROJECT STARTS HERE
              </p>
              <h2 className="font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.045em]">
                Let&apos;s make
                <br />
                the essential, exceptional.
              </h2>
              <p className="mt-5 max-w-132.5 text-[14px] leading-6 text-white/75">
                Tell us what you&apos;re building. Our Istanbul team is ready to
                understand your scope and shape the next steps.
              </p>
            </MotionReveal>
            <Link
              href="/contact"
              className="group inline-flex min-h-14 shrink-0 items-center justify-between gap-10 bg-[#f5f3ee] px-5 text-[12px] font-semibold tracking-[0.04em] text-[#122033] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              DISCUSS YOUR PROJECT
              <FiArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </section>
      </main>
    </HomeAnimations>
  );
}
