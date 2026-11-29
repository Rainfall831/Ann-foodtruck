/**
 * Resolve the public site origin for metadata, sitemap, and canonical URLs.
 * Prefers NEXT_PUBLIC_SITE_URL, then Netlify's URL/DEPLOY_PRIME_URL at build time.
 */
export function resolveSiteUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.URL,
    process.env.DEPLOY_PRIME_URL,
    "https://ann-foodtruck.netlify.app",
  ];

  for (const raw of candidates) {
    if (!raw?.trim()) continue;
    try {
      const url = new URL(raw.trim());
      if (url.protocol !== "http:" && url.protocol !== "https:") continue;
      // Strip path/query — metadataBase + sitemap need origin only
      return url.origin;
    } catch {
      // try next candidate
    }
  }

  return "https://ann-foodtruck.netlify.app";
}
