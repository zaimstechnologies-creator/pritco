import Image from "next/image";
import aboutTeamImage from "@/components/assets/images/unnamed.jpg";
import { HomeAnimations, MotionReveal } from "@/components/home/HomeAnimations";

export const metadata = {
  title: "About Us | PRITCO Contracting Turkey",
  description:
    "Learn about PRITCO's Turkish contracting division, engineering heritage, mission, and commitment to world-class project delivery.",
};

export default function AboutPage() {
  return (
    <HomeAnimations>
      <main className="flex-1 bg-[#FAF8FD] text-[#122033]">
      <section className="bg-[#001132] py-14 text-white sm:py-16">
      <MotionReveal className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:px-6 lg:px-8">
          <span className="text-[12px] font-semibold tracking-[0.08em] text-[#D9E2FF]">
            ABOUT PRITCO • SINCE 2010
          </span>
          <h1 className="max-w-4xl text-[32px] leading-9.5 font-bold tracking-[-0.5px] text-balance sm:text-[52px] sm:leading-14.5 sm:tracking-[-1px]">
            Connecting Opportunities, Building Lasting Infrastructure
          </h1>
          <p className="max-w-prose text-[18px] leading-7 text-[#D9E2FF]">
            Registered in Turkey and backed by over a decade of international
            engineering heritage with Prioritize General Trading (PGT), PRITCO is
            dedicated exclusively to contracting excellence.
          </p>
        </MotionReveal>
      </section>

      <section className="bg-[#FAF8FD] py-16">
        <div
          data-gsap-stagger
          className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8"
        >
          <div data-gsap-reveal className="overflow-hidden rounded-2xl bg-white shadow-[0_20px_60px_rgba(0,17,50,0.16)] lg:col-span-6">
            <Image
              src={aboutTeamImage}
              alt="Three PRITCO engineers reviewing construction plans at a project site"
              className="block h-auto w-full"
            />
          </div>

          <div data-gsap-reveal className="flex flex-col gap-4 lg:col-span-6">
            <span className="text-[12px] font-semibold tracking-[0.08em] text-[#BC0009]">
              TURKEY CONTRACTING DIVISION
            </span>
            <h2 className="text-[28px] leading-8.5 font-bold tracking-[-0.25px] text-[#1B1B1F] text-balance lg:text-[36px] lg:leading-11">
              Engineering Precision &amp; Uncompromising Safety
            </h2>
            <p className="text-[16px] leading-6 text-[#44464F]">
              Since 2010, our group has built a reputation as a reliable partner
              committed to technical rigor and client satisfaction. In Turkey,
              PRITCO focuses exclusively on industrial, energy, and civil
              contracting delivering resilient infrastructure that meets strict
              international standards.
            </p>
            <p className="text-[16px] leading-6 text-[#44464F]">
              Our multidisciplinary teams manage every phase from terrain surveys
              and trenching to pipeline welding, cathodic protection, and SCADA
              commissioning.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-[#C5C6D0] bg-[#FAF8FD] py-16">
        <div
          data-gsap-stagger
          className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8"
        >
          <article data-gsap-reveal className="flex flex-col gap-4 rounded border border-[#C5C6D0] bg-white p-8 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none lg:col-span-7">
            <span className="text-[12px] font-semibold tracking-[0.08em] text-[#BC0009]">
              CHAIRMAN&apos;S MESSAGE
            </span>
            <h2 className="text-[24px] leading-8 font-bold text-[#1B1B1F]">
              Commitment to World-Class Delivery
            </h2>
            <p className="text-[16px] leading-6 text-[#44464F]">
              &quot;Prioritize General Trading &amp; Contracting was founded with a
              passion for making a measurable impact. We believe in exceptional
              engineering service and a constant drive for improvement. This
              dedication has helped us achieve lasting success, fueled by a team
              of highly trained, reliable, organized, and persistent
              professionals.&quot;
            </p>
            <div className="border-t border-[#C5C6D0] pt-2">
              <span className="text-[16px] leading-6 font-semibold text-[#0B2553]">
                Mr. Hassan
              </span>
              <p className="text-[14px] leading-5 text-[#44464F]">
                Chairman, PRITCO &amp; PGT Group
              </p>
            </div>
          </article>

          <div className="flex flex-col gap-4 lg:col-span-5">
            <article data-gsap-reveal className="flex flex-col gap-2 rounded border border-[#C5C6D0] bg-white p-6 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none">
              <h3 className="text-[20px] leading-7 font-semibold text-[#0B2553]">
                Our Mission
              </h3>
              <p className="text-[16px] leading-6 text-[#44464F]">
                To exceed client expectations on every Turkish contracting
                project through unwavering commitment to schedule, safety, and
                engineering quality.
              </p>
            </article>
            <article data-gsap-reveal className="flex flex-col gap-2 rounded border border-[#C5C6D0] bg-white p-6 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none">
              <h3 className="text-[20px] leading-7 font-semibold text-[#0B2553]">
                Core Values
              </h3>
              <p className="text-[16px] leading-6 text-[#44464F]">
                Technical integrity, zero-incident HSE culture, transparent
                project governance, and long-term infrastructure resilience.
              </p>
            </article>
          </div>
        </div>
      </section>
      </main>
    </HomeAnimations>
  );
}
