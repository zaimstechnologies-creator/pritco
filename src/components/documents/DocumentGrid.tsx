"use client";

import Image, { type StaticImageData } from "next/image";
import { Expand, ExternalLink, Info } from "lucide-react";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export type DocumentItem = {
  /** Anchor id on the page. */
  slug: string;
  kind: string;
  title: string;
  issuer: string;
  date: string;
  /** Written description of the scan, for people who cannot see it. */
  shows: string;
  keyFacts: readonly (readonly [string, string])[];
  details: readonly (readonly [string, string])[];
  image: StaticImageData;
  note?: string;
};

export function DocumentGrid({ items }: { items: readonly DocumentItem[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((item) => (
        <li key={item.slug} id={item.slug} className="scroll-mt-28">
          <DocumentCard item={item} />
        </li>
      ))}
    </ul>
  );
}

function DocumentCard({ item }: { item: DocumentItem }) {
  return (
    <Dialog>
      <DialogTrigger
        nativeButton={false}
        aria-label={`Open ${item.kind.toLowerCase()}: ${item.title}`}
        render={
          <Card className="group h-full cursor-pointer gap-0 bg-white py-0 text-foreground shadow-[0_18px_40px_-28px_rgb(11_37_83/0.45)] ring-1 ring-border hover:-translate-y-1 hover:shadow-[0_26px_50px_-26px_rgb(11_37_83/0.5)] hover:ring-secondary/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary" />
        }
      >
        {/* One fixed page frame for every card. The scans have slightly
            different shapes and 3-6% scanner margins, so each is scaled to
            fill the frame and the margins fall outside it. */}
        <div className="relative aspect-[1/1.38] overflow-hidden bg-white">
          <Image
            src={item.image}
            alt=""
            placeholder="blur"
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="scale-[1.07] object-cover"
          />
        </div>
        <div aria-hidden="true" className="h-1 bg-secondary" />

        <CardHeader className="pt-5">
          <span className="mb-1 w-fit rounded-md bg-secondary/10 px-2 py-0.5 text-xs font-semibold text-secondary">
            {item.kind}
          </span>
          {/* Fixed two-line title so every card in a row lines up */}
          <CardTitle className="line-clamp-2 min-h-[2lh] text-lg leading-snug font-semibold text-primary">
            {item.title}
          </CardTitle>
          <CardDescription className="truncate text-muted-foreground">{item.date}</CardDescription>
        </CardHeader>

        <CardFooter className="mt-auto border-t-0 bg-transparent pt-4 pb-5">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary decoration-secondary decoration-2 underline-offset-4 group-hover:text-secondary group-hover:underline">
            <Expand aria-hidden="true" className="size-4" />
            View document
          </span>
        </CardFooter>
      </DialogTrigger>

      {/* Phone: document on top at a fixed height, details scroll below.
          Tablet and up: two columns at a fixed height, each fitting the
          screen; the whole page is always visible on the left. */}
      <DialogContent className="flex h-[min(92dvh,900px)] flex-col gap-0 overflow-hidden p-0 sm:max-w-[min(1080px,calc(100%-3rem))] md:grid md:h-[min(86dvh,780px)] md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        {/* Left: the document, scaled to fit the panel */}
        <div className="relative h-[44dvh] shrink-0 border-b bg-muted md:h-full md:border-r md:border-b-0">
          <Image
            src={item.image}
            alt={`Scan of the ${item.kind.toLowerCase()}: ${item.title}`}
            quality={90}
            placeholder="blur"
            fill
            sizes="(min-width: 1080px) 560px, (min-width: 768px) 52vw, 100vw"
            className="object-contain p-4 drop-shadow-[0_8px_18px_rgb(11_37_83/0.18)] sm:p-6"
          />
        </div>

        {/* Right: the details */}
        <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-8">
          <p className="flex flex-wrap items-center gap-2 pr-8 text-sm text-muted-foreground">
            <span className="rounded-md bg-primary px-2.5 py-1 text-xs font-semibold text-white">
              {item.kind}
            </span>
            {item.date}
          </p>
          <DialogTitle className="mt-3 text-xl leading-snug font-semibold text-primary sm:text-2xl">
            {item.title}
          </DialogTitle>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">Issued by {item.issuer}</p>

          <a
            href={item.image.src}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold text-primary hover:border-secondary/50 hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            <ExternalLink aria-hidden="true" className="size-4" />
            Open full size
            <span className="sr-only">(opens in a new tab)</span>
          </a>

          <dl className="mt-6 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
            {item.keyFacts.map(([term, value]) => (
              <div key={term} className="rounded-lg border px-3 py-2.5">
                <dt className="text-xs text-muted-foreground">{term}</dt>
                <dd className="mt-0.5 font-semibold break-words text-primary">{value}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-6 text-sm font-semibold text-primary">What this document shows</h3>
          <DialogDescription className="mt-1.5 text-[15px] leading-7 text-foreground">
            {item.shows}
          </DialogDescription>

          {item.note && (
            <p className="mt-5 flex gap-2.5 rounded-lg bg-secondary/10 px-3 py-2.5 text-sm leading-6">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-secondary" />
              {item.note}
            </p>
          )}

          <h3 className="mt-6 text-sm font-semibold text-primary">Details as printed</h3>
          <dl className="mt-2 border-t">
            {item.details.map(([term, value]) => (
              <div key={term} className="border-b py-2.5">
                <dt className="text-xs font-semibold text-muted-foreground">{term}</dt>
                <dd className="mt-0.5 text-sm leading-6 break-words">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </DialogContent>
    </Dialog>
  );
}
