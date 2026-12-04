import Link from "next/link";
import type { TeamMember } from "@/types";

export function HeadChef({ chef }: { chef: TeamMember }) {
  return (
    <section className="chef wrap" id="chef">
      <div className="section-head">
        <div>
          <div className="eyebrow">THE KITCHEN</div>
          <h2>Meet the chef</h2>
        </div>
        <span className="ornament" aria-hidden="true">
          ✦
        </span>
      </div>
      <section className="aboutblock">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={chef.imageSrc} alt={chef.imageAlt} />
        <div>
          <h3>
            {chef.role} {chef.name}
          </h3>
          <p>{chef.bio}</p>
          <Link href="/about">More about Caribbean Dreamz</Link>
          {" · "}
          <Link href="/menu">Explore the menu</Link>
        </div>
      </section>
    </section>
  );
}
