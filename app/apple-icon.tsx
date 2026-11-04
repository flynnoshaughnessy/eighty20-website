import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { publicFileDataUrl } from "@/lib/brand-image";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Apple touch icon: mark on solid white (iOS renders transparency as black). */
export default async function AppleIcon() {
  const mark = site.logos ? await publicFileDataUrl(site.logos.mark.src) : null;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FFFFFF",
        }}
      >
        {mark ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={mark} width={170} height={170} alt="" />
        ) : (
          <div style={{ fontSize: 80, fontWeight: 800, color: site.colors.accent }}>
            {site.wordmark.accent}
          </div>
        )}
      </div>
    ),
    size,
  );
}
