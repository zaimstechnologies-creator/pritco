import Image from "next/image";
import { Card } from "@/components/ui/card";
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
  {
    image: siteAerialVertical,
    title: "Storage tanks under construction",
    alt: "Aerial view of storage tanks and construction work across the site",
  },
  {
    image: siteAerialTanks,
    title: "Tank construction",
    alt: "Aerial view of storage tanks under construction",
  },
  {
    image: siteAerialOverview,
    title: "Construction and supply projects",
    alt: "Elevated view of an industrial construction site with storage tanks",
  },
  {
    image: siteAerialOverview2,
    title: "Tank construction",
    alt: "Aerial view across tanks and industrial construction work",
  },
  {
    image: siteAerialClose,
    title: "Tank construction",
    alt: "Elevated view of a storage tank and construction work",
  },
  {
    image: siteAerialAngle,
    title: "Storage tanks under construction",
    alt: "Aerial view of tank roof assembly and construction work",
  },
  {
    image: siteAerialAngled,
    title: "Tank construction",
    alt: "Aerial view of storage tanks under construction",
  },
  {
    image: tankConstructionTimestamp1,
    title: "Tank construction",
    alt: "Industrial tank construction with a date and time embedded in the image",
  },
  {
    image: tankConstructionTimestamp2,
    title: "Tank construction",
    alt: "Industrial tank under construction with a date and time embedded in the image",
  },
] as const;

export function ProjectPhotoGallery() {
  return (
    <section
      id="project-gallery"
      className="scroll-mt-24 paper-grid section-y"
    >
      <div className="container-page">
        <div className="mb-9 max-w-3xl">
          <p className="type-eyebrow text-secondary">
            CONSTRUCTION & CIVIL WORKS
          </p>
          <h2 className="type-h2 mt-3">
            Industrial tank construction.
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Industrial tank construction is Service F1 in this profile.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map(({ image, title, alt }) => (
            <Card
              role="article"
              key={image.src}
              className="surface ring-0 gap-0 p-0"
            >
              <figure className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  quality={90}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover/card:scale-[1.03]"
                />
              </figure>
              <div className="border-t border-border p-4">
                <h3 className="type-h3 text-primary">
                  {title}
                </h3>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
