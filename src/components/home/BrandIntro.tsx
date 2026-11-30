import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { aboutContent, branding } from "@/data";

export function BrandIntro() {
  const photo = aboutContent.kitchenPhotos[0];

  return (
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-wash)]">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
            The kitchen
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl leading-none tracking-tight text-[var(--color-ink)] sm:text-5xl">
            Meet {branding.name}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            {aboutContent.story[0]}
          </p>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
            {aboutContent.mission}
          </p>
          <div className="mt-8">
            <Button href="/about" variant="secondary">
              Our story
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
