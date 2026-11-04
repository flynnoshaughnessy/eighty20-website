import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { publicFileDataUrl } from "@/lib/brand-image";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

/** Favicon: the double-slash mark on a white tile so it reads on light and dark tabs. */
export default async function Icon() {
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
          borderRadius: 20,
        }}
      >
        {mark ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={mark} width={96} height={96} alt="" />
        ) : (
          <div style={{ fontSize: 48, fontWeight: 800, color: site.colors.accent }}>
            {site.wordmark.accent}
          </div>
        )}
      </div>
    ),
    size,
  );
}
