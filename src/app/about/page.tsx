import { AboutPageContent } from "@/components/about/AboutPageContent";
import { pageMetadata } from "@/lib/seo";
import { getRepositories } from "@/repositories";

export const metadata = pageMetadata(
  "About",
  "About Caribbean Dreamz Jamaican Food — mission and philosophy. Origin story and team details TBD.",
  "/about",
);

export default async function AboutPage() {
  const about = await getRepositories().content.getAbout();
  return <AboutPageContent content={about} />;
}
