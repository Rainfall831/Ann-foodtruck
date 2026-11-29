import { AboutPageContent } from "@/components/about/AboutPageContent";
import { pageMetadata } from "@/lib/seo";
import { getRepositories } from "@/repositories";

export const metadata = pageMetadata(
  "About",
  "The Ann's story, mission, food philosophy, and team — placeholder brand content ready to personalize.",
  "/about",
);

export default async function AboutPage() {
  const about = await getRepositories().content.getAbout();
  return <AboutPageContent content={about} />;
}
