import { LocationsPageContent } from "@/components/locations/LocationsPageContent";
import { pageMetadata } from "@/lib/seo";
import { getRepositories } from "@/repositories";

export const metadata = pageMetadata(
  "Locations & Schedule",
  "Find Caribbean Dreamz — today's stop, weekly schedule, and festival appearances. Locations still placeholder.",
  "/locations",
);

export default async function LocationsPage() {
  const repos = getRepositories();
  const [config, locations, events] = await Promise.all([
    repos.schedule.getOperatingConfig(),
    repos.locations.getLocations(),
    repos.locations.getEvents(),
  ]);

  return (
    <LocationsPageContent
      config={config}
      locations={locations}
      events={events}
    />
  );
}
