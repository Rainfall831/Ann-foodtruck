import { BrandIntro } from "@/components/home/BrandIntro";
import { CateringPromo } from "@/components/home/CateringPromo";
import { FeaturedMenu } from "@/components/home/FeaturedMenu";
import { Hero } from "@/components/home/Hero";
import { Testimonials } from "@/components/home/Testimonials";
import { TodayLocation } from "@/components/home/TodayLocation";
import { UpcomingSchedule } from "@/components/home/UpcomingSchedule";
import { pageMetadata } from "@/lib/seo";
import { getRepositories } from "@/repositories";

export const metadata = pageMetadata(
  "Jamaican Food",
  "Caribbean Dreamz Jamaican Food — oxtail, jerk chicken, curry, snapper, catering trays. Call 631-452-3383.",
  "/",
);

export default async function HomePage() {
  const repos = getRepositories();
  const [featured, testimonials, config, locations] = await Promise.all([
    repos.menu.getFeaturedItems(),
    repos.content.getTestimonials(),
    repos.schedule.getOperatingConfig(),
    repos.locations.getLocations(),
  ]);

  return (
    <>
      <Hero />
      <FeaturedMenu items={featured} />
      <TodayLocation config={config} locations={locations} />
      <UpcomingSchedule config={config} locations={locations} />
      <CateringPromo />
      <Testimonials items={testimonials} />
      <BrandIntro />
    </>
  );
}
