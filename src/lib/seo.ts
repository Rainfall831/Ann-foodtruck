import type { Metadata } from "next";
import { branding, contact, locations, menuItems, siteSeo } from "@/data";
import { formatPriceRange } from "@/lib/format";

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
          alt: `${branding.name}`,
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
  const sameAs = [
    contact.social.instagram,
    contact.social.facebook,
    contact.social.twitter,
    contact.social.tiktok,
  ].filter((url) => Boolean(url && url.trim()));

  return {
    "@context": "https://schema.org",
    "@type": ["FoodEstablishment", "LocalBusiness"],
    name: branding.legalName,
    image: siteSeo.ogImage,
    url: siteSeo.siteUrl,
    telephone: contact.phone,
    email: contact.email,
    description: branding.description,
    servesCuisine: ["Jamaican", "Caribbean"],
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
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** Menu / MenuItem JSON-LD from official main dishes only */
export function menuJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `${branding.name} Main Menu`,
    hasMenuSection: [
      {
        "@type": "MenuSection",
        name: "Main Dishes",
        hasMenuItem: menuItems.map((item) => ({
          "@type": "MenuItem",
          name: item.name,
          description: item.accompaniments
            ? `${item.description}. Served with ${item.accompaniments}.`
            : item.description,
          offers: {
            "@type": "Offer",
            price: String(item.price),
            priceCurrency: "USD",
            ...(item.priceMax != null
              ? {
                  description: formatPriceRange(item.price, item.priceMax),
                }
              : {}),
          },
        })),
      },
    ],
  };
}
