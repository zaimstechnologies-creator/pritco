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
    <section className="paper-grid section-y">
      <div className="container-page">
        <MotionReveal className="max-w-4xl">
          <p className="type-eyebrow text-secondary">
            IN PRACTICE OIL &amp; GAS
          </p>
          <h2 className="type-h2 mt-3">
            The plants PRITCO supplies to
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-foreground">
            PRITCO&apos;s oil and gas work is material supply against purchase
            orders: pipes, valves, tools, safety equipment and electrical and
            mechanical components, delivered to the point named on the order
            with the documents the client requires. The pipe orders from HDGSK
            JV and Teega Kapal International, reproduced in Appendices A and B,
            are examples of this work.
          </p>
        </MotionReveal>

        <div className="surface ring-0 mt-8 grid overflow-hidden lg:grid-cols-2">
          <div className="relative min-h-64 bg-muted sm:min-h-80">
            <Image
              src={profile04}
              alt="Branded visual created for this profile: a materials warehouse with bundled steel pipe, valves and fittings under a PRITCO banner. It illustrates PRITCO's oil and gas material supply (Service E); it is not a photograph of a PRITCO warehouse."
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <p className="type-eyebrow text-secondary">
              IN PRACTICE MATERIAL SUPPLY
            </p>
            <h3 className="type-h3 mt-3 text-primary sm:text-3xl">
              Pipes, valves and fittings, ready to order
            </h3>
            <p className="mt-4 text-[15px] leading-7 text-foreground">
              Material is quoted and supplied against the specification on the
              client&apos;s order - grade, schedule and standard are stated on
              the order itself, as on the Teega Kapal pipe order in Appendix B
              (A672 Gr.C65 pipe in sizes 18, 24 and 26, with test certificates
              on delivery).
            </p>
            <p className="mt-4 text-[11px] leading-5 text-muted-foreground">
              Branded visual created for this profile: a materials warehouse
              with bundled steel pipe, valves and fittings under a PRITCO
              banner. It illustrates PRITCO&apos;s oil and gas material supply
              (Service E); it is not a photograph of a PRITCO warehouse.
            </p>
          </div>
        </div>

        <MotionReveal className="mt-12 max-w-4xl">
          <p className="type-eyebrow text-secondary">
            IN PRACTICE SUPPLY &amp; LOGISTICS
          </p>
          <h3 className="type-h3 mt-3 sm:text-3xl">
            Pipe supply and port logistics
          </h3>
        </MotionReveal>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {examples.map(
            ({ image, title, alt, description, credit }) => (
              <Card
                role="article"
                key={title}
                className="surface ring-0 gap-0 p-0"
              >
                <figure className="relative aspect-[16/9] overflow-hidden bg-muted">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="object-cover"
                  />
                </figure>
                <div className="p-5 sm:p-6">
                  <h3 className="type-h3 text-primary">
                    {title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-6 text-foreground">
                    {description}
                  </p>
                  <p className="mt-3 text-[11px] leading-5 text-muted-foreground">
                    {credit}
                  </p>
                </div>
              </Card>
            ),
          )}
        </div>

        <Link
          href="/documents#orders"
          className="link-arrow mt-7"
        >
          View purchase order summaries
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
