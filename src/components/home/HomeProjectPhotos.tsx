import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import batchPlant from "@/components/assets/images/projects/batch-plant-close.jpg";
import tankConstruction from "@/components/assets/images/projects/tank-construction-workers.jpg";
import tankAerial from "@/components/assets/images/projects/tank-roof-aerial.jpg";

const photos = [
  {
    image: batchPlant,
    category: "BATCH PLANT",
    title: "Concrete production",
    alt: "ELKON batching plant equipment at the Basrah facility",
  },
  {
    image: tankConstruction,
    category: "TANK CONSTRUCTION",
    title: "Tank construction on site",
    alt: "Workers building a large industrial storage tank",
  },
  {
    image: tankAerial,
    category: "PROJECT SITE",
    title: "Aerial project view",
    alt: "Aerial view of large circular tanks under construction",
  },
] as const;

export function HomeProjectPhotos() {
  return (
    <section className="border-y border-[#d6d2c8] bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold tracking-[.2em] text-[#b32f2b]">
              PROJECT PHOTOS
            </p>
            <h2 className="mt-3 font-(family-name:--font-radio-canada) text-[clamp(2rem,4vw,3.3rem)] leading-[1.04] font-semibold tracking-[-.045em]">
              Work on the ground.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#62645f]">
            A closer look at PRITCO’s batch plant and construction work.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map(({ image, category, title, alt }) => (
            <Card
              role="article"
              key={image.src}
              className="gap-0 rounded-none border border-[#d6d2c8] bg-white p-0"
            >
              <figure className="relative aspect-[4/3] overflow-hidden bg-[#f0eee9]">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  quality={90}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover/card:scale-[1.03]"
                />
              </figure>
              <div className="p-5">
                <p className="text-[10px] font-bold tracking-[.16em] text-[#b32f2b]">
                  {category}
                </p>
                <h3 className="mt-2 font-(family-name:--font-radio-canada) text-xl font-semibold text-[#122033]">
                  {title}
                </h3>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Link
            href="/services#project-gallery"
            className="inline-flex min-h-12 items-center gap-3 bg-[#cf342d] px-6 text-[13px] font-semibold text-white transition-colors hover:bg-[#b32f2b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#cf342d]"
          >
            Explore more <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
