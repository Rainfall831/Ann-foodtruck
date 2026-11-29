import { MenuPageContent } from "@/components/menu/MenuPageContent";
import { pageMetadata } from "@/lib/seo";
import { getRepositories } from "@/repositories";

export const metadata = pageMetadata(
  "Menu",
  "Browse Ann's street-food menu — handhelds, bowls, sides, and drinks. Placeholder prices ready to replace.",
  "/menu",
);

export default async function MenuPage() {
  const repos = getRepositories();
  const [categories, items] = await Promise.all([
    repos.menu.getCategories(),
    repos.menu.getItems(),
  ]);

  return <MenuPageContent categories={categories} items={items} />;
}
