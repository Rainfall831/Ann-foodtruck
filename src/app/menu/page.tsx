import { MenuPageContent } from "@/components/menu/MenuPageContent";
import { pageMetadata } from "@/lib/seo";
import { getRepositories } from "@/repositories";

export const metadata = pageMetadata(
  "Menu",
  "Caribbean Dreamz menu — oxtail, goat, jerk chicken, curry, snapper, and more. Real flyer prices.",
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
