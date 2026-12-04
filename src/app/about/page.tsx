import { AboutPageContent } from "@/components/about/AboutPageContent";
import { pageMetadata } from "@/lib/seo";
import { getRepositories } from "@/repositories";

export const metadata = pageMetadata(
  "About",
  "Caribbean Dreamz brings authentic Jamaican plates to two weekly stops in Brooklyn.",
  "/about",
);

export default async function AboutPage() {
  const about = await getRepositories().content.getAbout();
  return <AboutPageContent content={about} />;
}
