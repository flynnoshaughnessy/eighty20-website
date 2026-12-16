import type { Metadata } from "next";
import { evx, metadataBase } from "@/config/evx";
import "./evx.css";

const canonical = evx.productionUrl ? "/" : undefined;

export const metadata: Metadata = {
  metadataBase: metadataBase(),
  title: evx.title,
  description: evx.description,
  applicationName: evx.name,
  alternates: canonical ? { canonical } : undefined,
  openGraph: {
    type: "website",
    siteName: evx.name,
    title: "EVX Advisory | More bookings. Less busywork.",
    description: evx.description,
    url: canonical,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "EVX Advisory | More bookings. Less busywork.",
    description: evx.description,
  },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
