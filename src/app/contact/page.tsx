import { ContactPageContent } from "@/components/contact/ContactPageContent";
import { pageMetadata } from "@/lib/seo";
import { getRepositories } from "@/repositories";

export const metadata = pageMetadata(
  "Contact",
  "Call or email for orders and catering. Weekdays at Kings County Hospital and Saturdays at Nostrand & Herkimer, 8:00 AM–6:00 PM.",
  "/contact",
);

export default async function ContactPage() {
  const contact = await getRepositories().content.getContact();
  return <ContactPageContent contact={contact} />;
}
