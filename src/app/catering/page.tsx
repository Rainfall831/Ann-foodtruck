import { CateringPageContent } from "@/components/catering/CateringPageContent";
import { pageMetadata } from "@/lib/seo";
import { getRepositories } from "@/repositories";

export const metadata = pageMetadata(
  "Catering",
  "Caribbean Dreamz catering trays — half and full tray pricing for Jamaican classics, sides, and pasta. Call 631-452-3383.",
  "/catering",
);

export default async function CateringPage() {
  const repos = getRepositories();
  const [items, categories, eventTypes] = await Promise.all([
    repos.catering.getTrayItems(),
    repos.catering.getCategories(),
    repos.catering.getEventTypes(),
  ]);

  return (
    <CateringPageContent
      items={items}
      categories={categories}
      eventTypes={eventTypes}
    />
  );
}
