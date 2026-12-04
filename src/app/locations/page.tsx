import { LocationsPageContent } from "@/components/locations/LocationsPageContent";
import { pageMetadata } from "@/lib/seo";
import { getRepositories } from "@/repositories";

export const metadata = pageMetadata(
  "Locations",
  "Monday through Saturday, 8:00 AM–6:00 PM, New York time. Closed Sundays.",
  "/locations",
);

export default async function LocationsPage() {
  const locations = await getRepositories().locations.getLocations();
  return <LocationsPageContent locations={locations} />;
}
