import { CateringPageContent } from "@/components/catering/CateringPageContent";
import { pageMetadata } from "@/lib/seo";
import { getRepositories } from "@/repositories";

export const metadata = pageMetadata(
  "Catering",
  "Build your spread with half and full trays. Call to order or prepare a catering inquiry.",
  "/catering",
);

export default async function CateringPage() {
  const repos = getRepositories();
  const [trays, sides, eventTypes] = await Promise.all([
    repos.catering.getTrayItems(),
    repos.catering.getSides(),
    repos.catering.getEventTypes(),
  ]);

  return (
    <CateringPageContent trays={trays} sides={sides} eventTypes={eventTypes} />
  );
}
