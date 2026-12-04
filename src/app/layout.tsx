import type { Metadata, Viewport } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { LocalBusinessJsonLd } from "@/components/seo/JsonLd";
import { branding, siteSeo } from "@/data";
import "./globals.css";

export const metadata: Metadata = {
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
        alt: `${branding.name} logo`,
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
  themeColor: "#007847",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" data-scroll-behavior="smooth">
      <body>
        <LocalBusinessJsonLd />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
