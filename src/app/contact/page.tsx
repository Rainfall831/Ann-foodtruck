import { ContactPageContent } from "@/components/contact/ContactPageContent";
import { pageMetadata } from "@/lib/seo";
import { getRepositories } from "@/repositories";

export const metadata = pageMetadata(
  "Contact",
  "Contact Caribbean Dreamz — call 631-452-3383. Email and social profiles TBD.",
  "/contact",
);

export default async function ContactPage() {
  const repos = getRepositories();
  const [contact, config] = await Promise.all([
    repos.content.getContact(),
    repos.schedule.getOperatingConfig(),
  ]);

  return <ContactPageContent contact={contact} config={config} />;
}
