import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { publicFileDataUrl } from "@/lib/brand-image";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share image: ink background, light logo, tagline, and the slash mark. */
export default async function OpengraphImage() {
  const logo = site.logos ? await publicFileDataUrl(site.logos.light.src) : null;
  const { ink, accent, mutedOnDark } = site.colors;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: ink,
          padding: "72px 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Slash mark, same geometry as components/HeroSlashes.tsx */}
        <svg
          viewBox="33 123 447 264"
          width={760}
          height={449}
          style={{ position: "absolute", right: -170, bottom: -90 }}
        >
          <path d="M258 123 H386 L163 387 H33 Z" fill="#FFFFFF" />
          <path d="M352 208 H480 L335 387 H207 Z" fill={accent} />
        </svg>

        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logo} width={380} height={96} alt="" />
        ) : (
          <div style={{ display: "flex", fontSize: 56, fontWeight: 800, color: "#FFFFFF" }}>
            {site.wordmark.lead}
            <span style={{ color: accent }}>{site.wordmark.accent}</span>
            {site.wordmark.trail}
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 700 }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            {site.tagline}
          </div>
          <div style={{ marginTop: 24, fontSize: 28, color: mutedOnDark }}>{site.domain}</div>
        </div>
      </div>
    ),
    size,
  );
}
