import type { Metadata } from "next";
import { branding, contact, locations, siteSeo } from "@/data";

export function pageMetadata(
  title: string,
  description: string,
  path = "",
): Metadata {
  const url = `${siteSeo.siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: branding.name,
      locale: siteSeo.locale,
      type: "website",
      images: [
        {
          url: siteSeo.ogImage,
          width: 1200,
          height: 630,
          alt: `${branding.name} food truck`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [siteSeo.ogImage],
    },
  };
}

export function localBusinessJsonLd() {
  const primary = locations[0];
  return {
    "@context": "https://schema.org",
    "@type": ["FoodEstablishment", "LocalBusiness"],
    name: branding.legalName,
    image: siteSeo.ogImage,
    url: siteSeo.siteUrl,
    telephone: contact.phone,
    email: contact.email,
    description: branding.description,
    servesCuisine: ["Street Food", "American", "Mexican-inspired"],
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: primary.address,
      addressLocality: primary.city,
      addressRegion: primary.state,
      postalCode: primary.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: primary.geo.lat,
      longitude: primary.geo.lng,
    },
    // PLACEHOLDER — replace with real sameAs / social profiles
    sameAs: [
      contact.social.instagram,
      contact.social.facebook,
      contact.social.twitter,
    ],
  };
}
