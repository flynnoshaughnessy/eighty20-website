import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Inter, Inter_Tight } from "next/font/google";
import { site } from "@/config/site";
import { UtmCapture } from "@/components/UtmCapture";
import "./globals.css";

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const display = Inter_Tight({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Automation & AI for independent practices`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: site.colors.ink,
};

const brandVars = {
  "--brand-ink": site.colors.ink,
  "--brand-accent": site.colors.accent,
  "--brand-accent-hover": site.colors.accentHover,
  "--brand-mist": site.colors.mist,
  "--brand-line": site.colors.line,
  "--brand-muted": site.colors.muted,
  "--brand-muted-dark": site.colors.mutedOnDark,
} as CSSProperties;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      style={brandVars}
      className={`${body.variable} ${display.variable} antialiased`}
    >
      <body className="min-h-dvh bg-white font-sans text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-ink focus:shadow-lg"
        >
          Skip to content
        </a>
        <UtmCapture />
        {children}
      </body>
    </html>
  );
}
