import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MotionReveal } from "@/components/home/HomeAnimations";
import { Card } from "@/components/ui/card";
import profile04 from "@/components/assets/images/profile/profile-04.jpg";
import profile10 from "@/components/assets/images/profile/profile-10.jpg";
import profile11 from "@/components/assets/images/profile/profile-11.jpg";

const examples = [
  {
    image: profile10,
    title: "Pipe supply",
    alt: "Large-diameter steel pipes stacked in a storage yard. Illustrative photograph; not a PRITCO yard.",
    description:
      "Pipe supply is evidenced in this profile by the HDGSK JV and Teega Kapal orders in Appendices A and B.",
    credit: "Illustrative photograph; not a PRITCO yard. Source: All Steel Pipe.",
  },
  {
    image: profile11,
    title: "Port logistics",
    alt: "Container ship loading at a port, seen from above. Illustrative photograph.",
    description:
      "PRITCO's orders move by sea where the order requires it - the Teega Kapal order states ship via sea, F.O.B. China, DDP; the Samsung C&T order was delivered to Musaffah Port, Abu Dhabi.",
    credit: "Illustrative photograph. Source: Innovus Power.",
  },
] as const;

export function SupplyLogisticsSection() {
  return (
    <section className="border-y border-[#d6d2c8] bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <MotionReveal className="max-w-4xl">
          <p className="text-[11px] font-bold tracking-[.18em] text-[#b32f2b]">
            IN PRACTICE OIL &amp; GAS
          </p>
          <h2 className="mt-3 font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3rem)] leading-tight font-semibold tracking-[-.04em]">
            The plants PRITCO supplies to
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-[#20314a]">
            PRITCO&apos;s oil and gas work is material supply against purchase
            orders: pipes, valves, tools, safety equipment and electrical and
            mechanical components, delivered to the point named on the order
            with the documents the client requires. The pipe orders from HDGSK
            JV and Teega Kapal International, reproduced in Appendices A and B,
            are examples of this work.
          </p>
        </MotionReveal>

        <div className="mt-8 grid overflow-hidden border border-[#d6d2c8] bg-[#f3f1f4] lg:grid-cols-2">
          <div className="relative min-h-64 bg-[#e8e5de] sm:min-h-80">
            <Image
              src={profile04}
              alt="Branded visual created for this profile: a materials warehouse with bundled steel pipe, valves and fittings under a PRITCO banner. It illustrates PRITCO's oil and gas material supply (Service E); it is not a photograph of a PRITCO warehouse."
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <p className="text-[11px] font-bold tracking-[.18em] text-[#b32f2b]">
              IN PRACTICE MATERIAL SUPPLY
            </p>
            <h3 className="mt-3 font-(family-name:--font-radio-canada) text-2xl font-semibold tracking-[-.03em] text-[#122033] sm:text-3xl">
              Pipes, valves and fittings, ready to order
            </h3>
            <p className="mt-4 text-[14px] leading-7 text-[#20314a]">
              Material is quoted and supplied against the specification on the
              client&apos;s order - grade, schedule and standard are stated on
              the order itself, as on the Teega Kapal pipe order in Appendix B
              (A672 Gr.C65 pipe in sizes 18, 24 and 26, with test certificates
              on delivery).
            </p>
            <p className="mt-4 text-[11px] leading-5 text-[#62645f]">
              Branded visual created for this profile: a materials warehouse
              with bundled steel pipe, valves and fittings under a PRITCO
              banner. It illustrates PRITCO&apos;s oil and gas material supply
              (Service E); it is not a photograph of a PRITCO warehouse.
            </p>
          </div>
        </div>

        <MotionReveal className="mt-12 max-w-4xl">
          <p className="text-[11px] font-bold tracking-[.18em] text-[#b32f2b]">
            IN PRACTICE SUPPLY &amp; LOGISTICS
          </p>
          <h3 className="mt-3 font-(family-name:--font-radio-canada) text-2xl font-semibold tracking-[-.03em] sm:text-3xl">
            Pipe supply and port logistics
          </h3>
        </MotionReveal>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {examples.map(
            ({ image, title, alt, description, credit }) => (
              <Card
                role="article"
                key={title}
                className="gap-0 rounded-none border border-[#d6d2c8] bg-[#f3f1f4] p-0"
              >
                <figure className="relative aspect-[16/9] overflow-hidden bg-[#f0eee9]">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="object-cover"
                  />
                </figure>
                <div className="p-5 sm:p-6">
                  <h3 className="font-(family-name:--font-radio-canada) text-xl font-semibold text-[#122033]">
                    {title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-6 text-[#20314a]">
                    {description}
                  </p>
                  <p className="mt-3 text-[11px] leading-5 text-[#62645f]">
                    {credit}
                  </p>
                </div>
              </Card>
            ),
          )}
        </div>

        <Link
          href="/documents#orders"
          className="mt-7 inline-flex min-h-11 items-center gap-2 text-[13px] font-semibold text-[#0b2553] underline decoration-[#cf342d] underline-offset-4 transition-colors hover:text-[#b32f2b]"
        >
          View purchase order summaries
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
