import type { MenuItem, SpecialtyPastaOption } from "@/types";
import { contact, menuIntro } from "@/data";
import { formatPriceRange } from "@/lib/format";

function dishMeta(item: MenuItem): string {
  const parts: string[] = [];
  if (item.filterTags.includes("meat")) parts.push("Meat");
  if (item.filterTags.includes("chicken")) parts.push("Chicken");
  if (item.filterTags.includes("seafood")) parts.push("Seafood");
  if (item.featured) parts.push("Featured");
  return parts.join(" · ");
}

function hasDualPrice(item: MenuItem): boolean {
  return item.priceMax != null && item.priceMax !== item.price;
}

export function MenuPageContent({
  items,
  pasta,
}: {
  items: MenuItem[];
  pasta: SpecialtyPastaOption[];
}) {
  return (
    <main id="main-content" className="inside wrap">
      <h1>The truck menu</h1>
      <p className="intro">{menuIntro.subhead}</p>
      <div className="menu-list">
        {items.map((item) => (
          <article className="dish" key={item.id}>
            <div>
              <h3>{item.name}</h3>
              {item.description ? <p>{item.description}</p> : null}
              {item.accompaniments ? <p>{item.accompaniments}</p> : null}
              <small>{dishMeta(item)}</small>
            </div>
            <div className="dish-price">
              <b>{formatPriceRange(item.price, item.priceMax)}</b>
              {hasDualPrice(item) ? (
                <small>Call to confirm portion options</small>
              ) : null}
            </div>
          </article>
        ))}
      </div>
      <section className="panel">
        <h2>Creamy Parmesan Penne</h2>
        <p>{pasta.map((option) => option.name).join(", ")}</p>
        <a href={contact.phoneHref}>Call for pricing</a>
      </section>
    </main>
  );
}
