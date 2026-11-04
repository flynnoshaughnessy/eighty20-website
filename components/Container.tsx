import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

/** Small uppercase label above section headlines. */
export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p
      className={`mb-5 text-sm font-semibold uppercase tracking-[0.14em] ${
        dark ? "text-muted-dark" : "text-accent"
      }`}
    >
      {children}
    </p>
  );
}

/** Oversized, tight-tracked section headline. */
export function SectionHeadline({
  children,
  id,
  className = "",
}: {
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`font-display text-[clamp(2.25rem,5.5vw,4.25rem)] font-extrabold leading-[1] tracking-[-0.035em] text-balance ${className}`}
    >
      {children}
    </h2>
  );
}
