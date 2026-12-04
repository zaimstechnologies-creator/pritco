import Image from "next/image";
import siteAerialVertical from "@/components/assets/images/projects/site-aerial-vertical.jpg";
import siteAerialTanks from "@/components/assets/images/projects/site-aerial-tanks.jpg";
import siteAerialOverview from "@/components/assets/images/projects/site-aerial-overview.jpg";
import siteAerialOverview2 from "@/components/assets/images/projects/site-aerial-overview-2.jpg";
import siteAerialClose from "@/components/assets/images/projects/site-aerial-close.jpg";
import siteAerialAngle from "@/components/assets/images/projects/site-aerial-angle.jpg";
import siteAerialAngled from "@/components/assets/images/projects/site-aerial-angled.jpg";
import tankConstructionTimestamp1 from "@/components/assets/images/projects/tank-construction-timestamp-1.jpg";
import tankConstructionTimestamp2 from "@/components/assets/images/projects/tank-construction-timestamp-2.jpg";

const photos = [
  { image: siteAerialVertical, title: "Storage tanks under construction", alt: "Aerial view of storage tanks and construction work across the site" },
  { image: siteAerialTanks, title: "Tank construction", alt: "Aerial view of storage tanks under construction" },
  { image: siteAerialOverview, title: "Construction and supply projects", alt: "Elevated view of an industrial construction site with storage tanks" },
  { image: siteAerialOverview2, title: "Tank construction", alt: "Aerial view across tanks and industrial construction work" },
  { image: siteAerialClose, title: "Tank construction", alt: "Elevated view of a storage tank and construction work" },
  { image: siteAerialAngle, title: "Storage tanks under construction", alt: "Aerial view of tank roof assembly and construction work" },
  { image: siteAerialAngled, title: "Tank construction", alt: "Aerial view of storage tanks under construction" },
  { image: tankConstructionTimestamp1, title: "Tank construction", alt: "Industrial tank construction with a date and time embedded in the image" },
  { image: tankConstructionTimestamp2, title: "Tank construction", alt: "Industrial tank under construction with a date and time embedded in the image" },
] as const;

/** Tank construction photographs: an even grid, every photo the same
    size, with the caption over the foot of each picture. */
export function TankDrift() {
  return (
    <section
      id="project-gallery"
      aria-labelledby="tanks-heading"
      className="scroll-mt-24 bg-navy-deep py-24 text-white sm:py-32"
    >
      <div className="container-page">
        <div className="max-w-3xl">
          <h2 id="tanks-heading" data-split className="type-section">
            Industrial tank construction.
          </h2>
          <p className="type-lead mt-5 max-w-2xl text-white/75">
            Industrial tank construction is part of PRITCO&apos;s construction
            and civil engineering work. These photographs show storage tanks
            under construction on site.
          </p>
        </div>

        <ul data-file="children" className="mt-14 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {photos.map(({ image, title, alt }) => (
            <li key={image.src}>
              <figure className="group relative aspect-[4/3] overflow-hidden rounded-[4px] bg-primary">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy-deep/90 to-transparent px-5 pt-10 pb-4 text-[14px] font-medium text-white">
                  {title}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
