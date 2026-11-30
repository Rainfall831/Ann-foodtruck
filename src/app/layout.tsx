import type { Metadata, Viewport } from "next";
import { Archivo_Black, Figtree } from "next/font/google";
import { SiteShell } from "@/components/layout/SiteShell";
import { LocalBusinessJsonLd } from "@/components/seo/JsonLd";
import { branding, siteSeo } from "@/data";
import "./globals.css";

const display = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Figtree({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  // siteSeo.siteUrl is always a validated absolute origin (see resolveSiteUrl)
  metadataBase: new URL(siteSeo.siteUrl),
  title: {
    default: siteSeo.defaultTitle,
    template: siteSeo.titleTemplate,
  },
  description: siteSeo.description,
  applicationName: branding.name,
  openGraph: {
    type: "website",
    locale: siteSeo.locale,
    url: siteSeo.siteUrl,
    siteName: branding.legalName,
    title: siteSeo.defaultTitle,
    description: siteSeo.description,
    images: [
      {
        url: siteSeo.ogImage,
        width: 1200,
        height: 630,
        alt: `${branding.name} Jamaican Food`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteSeo.defaultTitle,
    description: siteSeo.description,
    images: [siteSeo.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#1a1410",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
        <LocalBusinessJsonLd />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
