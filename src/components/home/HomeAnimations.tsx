import type { ReactNode } from "react";

export function HomeAnimations({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function MotionReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
