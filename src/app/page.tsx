import { CateringPromo } from "@/components/home/CateringPromo";
import { FeaturedMenu } from "@/components/home/FeaturedMenu";
import { HeadChef } from "@/components/home/HeadChef";
import { Hero } from "@/components/home/Hero";
import { RouteStrip } from "@/components/home/RouteStrip";
import { TodayLocation } from "@/components/home/TodayLocation";
import { Welcome } from "@/components/home/Welcome";
import { pageMetadata } from "@/lib/seo";
import { getRepositories } from "@/repositories";

export const metadata = pageMetadata(
  "Caribbean Dreamz Jamaican Food",
  "Authentic Jamaican plates, catering trays, and Creamy Parmesan Penne from Caribbean Dreamz Jamaican Food in Brooklyn.",
  "/",
);

export default async function HomePage() {
  const repos = getRepositories();
  const [locations, about] = await Promise.all([
    repos.locations.getLocations(),
    repos.content.getAbout(),
  ]);
  const chef = about.team[0];

  return (
    <main id="main-content">
      <Hero />
      <RouteStrip />
      <Welcome text={about.welcome} />
      <CateringPromo />
      <FeaturedMenu />
      <TodayLocation locations={locations} />
      {chef ? <HeadChef chef={chef} /> : null}
    </main>
  );
}
