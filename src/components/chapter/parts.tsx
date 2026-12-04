import type { ReactNode } from "react";

/** Section heading: the heading and an optional lead paragraph. */
export function SectionHead({
  title,
  id,
  tone = "paper",
  align = "start",
  children,
}: {
  title: string;
  id: string;
  tone?: "paper" | "navy";
  align?: "start" | "center";
  children?: ReactNode;
}) {
  const navy = tone === "navy";
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <h2 id={id} data-split className={`type-section ${navy ? "text-white" : "text-primary"}`}>
        {title}
      </h2>
      {children && (
        <div data-file className={`type-lead mt-5 max-w-2xl ${align === "center" ? "mx-auto" : ""} ${navy ? "text-white/75" : "text-muted-foreground"}`}>
          {children}
        </div>
      )}
    </div>
  );
}

/** Small red approval stamp, pressed in when it scrolls into view. */
export function Stamp({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      data-stamp
      className={`inline-flex -rotate-3 items-center rounded-[3px] border-2 border-secondary px-2 py-0.5 text-[12px] leading-4 font-bold tracking-wide text-secondary uppercase ${className}`}
    >
      {children}
    </span>
  );
}
