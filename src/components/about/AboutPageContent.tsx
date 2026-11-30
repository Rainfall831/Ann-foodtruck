import Image from "next/image";
import type { AboutContent } from "@/types";
import { Section } from "@/components/ui/Section";
import { branding } from "@/data";

export function AboutPageContent({ content }: { content: AboutContent }) {
  return (
    <>
      <Section
        eyebrow="About"
        title={`The ${branding.name} story`}
        description="Origin story is still placeholder until the client provides the real narrative."
      >
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="space-y-4 text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            {content.story.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-wash)]">
            <Image
              src={content.kitchenPhotos[0].src}
              alt={content.kitchenPhotos[0].alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </Section>

      <Section className="bg-[var(--color-ink)] text-[var(--color-paper)]">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
          Mission
        </p>
        <p className="max-w-3xl font-[family-name:var(--font-display)] text-3xl leading-tight tracking-tight sm:text-4xl">
          {content.mission}
        </p>
      </Section>

      <Section
        eyebrow="Food philosophy"
        title="How we cook"
        description="Three principles that keep the board honest."
      >
        <ol className="grid gap-6 md:grid-cols-3">
          {content.philosophy.map((line, index) => (
            <li key={line} className="border border-[var(--color-line)] p-6">
              <span className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-accent)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-ink)]">
                {line}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        eyebrow="Team"
        title="Who’s at the window"
        description="Team names TBD — sample slot until real bios arrive."
        className="bg-[var(--color-wash)]"
      >
        <ul className="grid gap-8 md:grid-cols-3">
          {content.team.map((member) => (
            <li key={member.id}>
              <div className="relative aspect-[3/4] overflow-hidden bg-[var(--color-paper)]">
                <Image
                  src={member.imageSrc}
                  alt={member.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl tracking-tight">
                {member.name}
              </h3>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                {member.role}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                {member.bio}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Behind the pass" title="Truck & kitchen">
        <ul className="grid gap-4 sm:grid-cols-2">
          {content.kitchenPhotos.map((photo) => (
            <li key={photo.id} className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
