import Link from "next/link";
import type { AboutContent } from "@/types";
import { branding } from "@/data";

export function AboutPageContent({ content }: { content: AboutContent }) {
  const chef = content.team[0];

  return (
    <main id="main-content" className="inside wrap">
      <h1>About {branding.shortName}</h1>
      <p className="intro">{content.story[0]}</p>

      {chef ? (
        <section className="aboutblock">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={chef.imageSrc} alt={chef.imageAlt} />
          <div>
            <h2>
              {chef.role} {chef.name}
            </h2>
            <p>{chef.bio}</p>
            {content.story[1] ? <p>{content.story[1]}</p> : null}
            <Link href="/menu">Explore the menu</Link>
            {" · "}
            <Link href="/catering">See catering trays</Link>
          </div>
        </section>
      ) : null}

      <section className="panel">
        <h2>Our mission</h2>
        <p>{content.mission}</p>
        <ul className="philosophy">
          {content.philosophy.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
