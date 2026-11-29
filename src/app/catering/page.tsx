import { CateringPageContent } from "@/components/catering/CateringPageContent";
import { pageMetadata } from "@/lib/seo";
import { getRepositories } from "@/repositories";

export const metadata = pageMetadata(
  "Catering",
  "Book Ann's for weddings, birthdays, corporate, and private events. Placeholder packages with a mock inquiry form.",
  "/catering",
);

export default async function CateringPage() {
  const repos = getRepositories();
  const [packages, eventTypes] = await Promise.all([
    repos.catering.getPackages(),
    repos.catering.getEventTypes(),
  ]);

  return (
    <CateringPageContent packages={packages} eventTypes={eventTypes} />
  );
}
