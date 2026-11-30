import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { branding } from "@/data";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=1800&q=80";

export function Hero() {
  return (
    <section className="relative isolate min-h-[88vh] overflow-hidden bg-[var(--color-ink)] text-[var(--color-paper)]">
      <Image
        src={HERO_IMAGE}
        alt="Jerk chicken and Jamaican plates — Caribbean Dreamz"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-70"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(120deg,rgba(26,20,16,0.92)_0%,rgba(26,20,16,0.55)_50%,rgba(196,30,58,0.28)_100%)]"
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20 lg:px-8">
        <p className="animate-fade-up mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-gold)]">
          Jamaican Food
        </p>
        <p className="animate-fade-up mb-4 font-[family-name:var(--font-display)] text-4xl tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
          {branding.logoText}
        </p>
        <h1 className="animate-fade-up-delay max-w-xl font-[family-name:var(--font-display)] text-2xl leading-[0.95] tracking-tight text-white sm:text-3xl md:text-4xl">
          {branding.tagline}
        </h1>
        <p className="animate-fade-up-delay-2 mt-5 max-w-md text-base text-stone-200 sm:text-lg">
          Oxtail, jerk, curry, snapper — plates and catering trays. Call 631-452-3383.
        </p>
        <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap gap-3">
          <Button href="/menu" variant="primary">
            View Menu
          </Button>
          <Button href="/catering" variant="invert">
            Catering trays
          </Button>
        </div>
      </div>
    </section>
  );
}
