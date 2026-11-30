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
          alt: `${branding.name} Jamaican Food`,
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
    ...(contact.email.toLowerCase().includes("tbd")
      ? {}
      : { email: contact.email }),
    description: branding.description,
    servesCuisine: ["Jamaican", "Caribbean", "Street Food"],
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
    // Social sameAs omitted until real profiles are provided (currently TBD)
    sameAs: [
      contact.social.instagram,
      contact.social.facebook,
      contact.social.twitter,
    ].filter((url) => url.startsWith("http")),
  };
}
