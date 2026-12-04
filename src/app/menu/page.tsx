import { MenuPageContent } from "@/components/menu/MenuPageContent";
import { MenuJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { getRepositories } from "@/repositories";

export const metadata = pageMetadata(
  "Menu",
  "Choose a Jamaican plate with the sides listed below. Call (631) 452-3383 to order.",
  "/menu",
);

export default async function MenuPage() {
  const repos = getRepositories();
  const [items, pasta] = await Promise.all([
    repos.menu.getItems(),
    repos.menu.getSpecialtyPasta(),
  ]);

  return (
    <>
      <MenuJsonLd />
      <MenuPageContent items={items} pasta={pasta} />
    </>
  );
}
