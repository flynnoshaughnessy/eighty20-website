import Image from "next/image";
import { site } from "@/config/site";

type Props = {
  /** "dark" = navy wordmark for light backgrounds; "light" = white wordmark for dark backgrounds. */
  variant: "dark" | "light";
  /** Display width in px. Clamped to the file's native width (never upscaled). */
  width: number;
  preload?: boolean;
  className?: string;
};

export function Logo({ variant, width, preload, className }: Props) {
  const asset = site.logos?.[variant];

  if (!asset) {
    // TODO: logo files missing — showing the text wordmark instead.
    const { lead, accent, trail } = site.wordmark;
    return (
      <span
        className={`font-display text-2xl font-extrabold tracking-tight ${
          variant === "light" ? "text-white" : "text-ink"
        } ${className ?? ""}`}
      >
        {lead}
        <span className="text-accent">{accent}</span>
        {trail}
      </span>
    );
  }

  const w = Math.min(width, asset.width);
  const h = Math.round((w * asset.height) / asset.width);
  return (
    <Image
      src={asset.src}
      alt={site.name}
      width={w}
      height={h}
      preload={preload}
      loading={preload ? "eager" : undefined}
      className={className}
      // A className can set a smaller responsive width; otherwise pin the width.
      style={className?.includes("w-") ? { height: "auto" } : { width: w, height: "auto" }}
    />
  );
}
