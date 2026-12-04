import Link from "next/link";

const dishes = [
  {
    src: "/dish-0.webp",
    alt: "Charred Jamaican jerk chicken with lime and thyme",
    name: "Jerk Chicken",
  },
  {
    src: "/dish-1.webp",
    alt: "Golden curry goat with potatoes",
    name: "Goat",
  },
  {
    src: "/dish-2.webp",
    alt: "Braised oxtail with rice and peas",
    name: "Oxtail",
  },
] as const;

export function FeaturedMenu() {
  return (
    <section className="menu wrap" id="menu">
      <div className="section-head">
        <div>
          <div className="eyebrow">FROM THE TRUCK</div>
          <h2>Island favorites</h2>
        </div>
        <span className="ornament" aria-hidden="true">
          ✦
        </span>
      </div>
      <div className="dishes">
        {dishes.map((dish) => (
          <article key={dish.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={dish.src} alt={dish.alt} />
            <h3>{dish.name}</h3>
          </article>
        ))}
      </div>
      <p>
        <Link href="/menu">View the full menu and prices</Link>
      </p>
    </section>
  );
}
