import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MotionReveal } from "@/components/home/HomeAnimations";
import batchPlant from "@/components/assets/images/projects/batch-plant-overview.jpg";

const plantFacts = [
  ["2.9 km", "Plant to project site"],
  ["Under 5 min", "Transit to the pour"],
  ["ELKON", "PLC/SCADA control"],
  ["On-site lab", "Strength-age testing"],
] as const;

const fleet = [
  ["6", "Concrete pumps", "Boom reach up to 62 m"],
  ["16", "Mixer trucks", "Mercedes-Benz, 10 m3 each"],
  ["2", "Water tankers", "20 and 21.5 tonnes"],
] as const;

/** Home page feature on PRITCO's own concrete operation in Basrah.
    Two equal columns: photo with plant facts under it, and text with the fleet. */
export function HomeProjectPhotos() {
  return (
    <section
      aria-labelledby="batch-plant-heading"
      className="section-y"
    >
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Left: photo, stretched to the height of the text column, then facts */}
        <MotionReveal className="flex flex-col gap-4">
          <figure className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted ring-1 ring-border lg:aspect-auto lg:min-h-80 lg:flex-1">
            <Image
              src={batchPlant}
              alt="PRITCO batch plant in the Basrah project corridor, with ELKON cement silos, the mixing tower and conveyor."
              fill
              placeholder="blur"
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </figure>

          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {plantFacts.map(([value, label]) => (
              <div key={value} className="surface flex flex-col px-4 py-3.5">
                {/* Label first for screen readers, shown under the value */}
                <dt className="order-2 mt-1 text-[13px] leading-5 text-muted-foreground">{label}</dt>
                <dd className="order-1 font-(family-name:--font-display) text-lg leading-tight font-semibold text-primary">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </MotionReveal>

        {/* Right: text, fleet and link */}
        <div className="flex flex-col justify-center">
          <h2
            id="batch-plant-heading"
            className="type-h2 text-primary"
          >
            Our own batch plant in Basrah
          </h2>
          <div aria-hidden="true" className="mt-5 h-1 w-14 bg-secondary" />
          <p className="type-lead mt-6 text-muted-foreground">
            PRITCO produces and delivers concrete from its own plant in the Basrah
            project corridor in Iraq. Concrete leaves the plant and reaches the pour
            in under five minutes, which helps preserve workability and keeps pours
            continuous.
          </p>

          <h3 className="mt-8 text-[15px] font-semibold text-primary">
            Fleet register: 24 units, all BOC approved
          </h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {fleet.map(([count, name, detail]) => (
              <li
                key={name}
                className="surface border-t-2 border-secondary px-4 py-3.5"
              >
                <span className="block font-(family-name:--font-display) text-2xl leading-none font-semibold text-primary">
                  {count}
                </span>
                <span className="mt-2 block text-sm font-medium text-foreground">{name}</span>
                <span className="mt-0.5 block text-[13px] leading-5 text-muted-foreground">
                  {detail}
                </span>
              </li>
            ))}
          </ul>

          <Link
            href="/services#concrete"
            className="btn btn-navy mt-8 w-fit"
          >
            Concrete and fleet details
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
