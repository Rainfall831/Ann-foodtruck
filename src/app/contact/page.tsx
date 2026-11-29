import { ContactPageContent } from "@/components/contact/ContactPageContent";
import { pageMetadata } from "@/lib/seo";
import { getRepositories } from "@/repositories";

export const metadata = pageMetadata(
  "Contact",
  "Contact Ann's food truck — mock form, phone, email, socials, and operating info.",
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
