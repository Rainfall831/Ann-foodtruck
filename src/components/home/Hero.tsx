import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { branding } from "@/data";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1565123409695-7b5ef63a2efb?auto=format&fit=crop&w=1800&q=80";

export function Hero() {
  return (
    <section className="relative isolate min-h-[88vh] overflow-hidden bg-[var(--color-ink)] text-[var(--color-paper)]">
      <Image
        src={HERO_IMAGE}
        alt="Food truck serving street food at dusk"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-70"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(120deg,rgba(28,25,23,0.88)_0%,rgba(28,25,23,0.45)_55%,rgba(28,25,23,0.25)_100%)]"
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20 lg:px-8">
        <p className="animate-fade-up mb-4 font-[family-name:var(--font-display)] text-5xl tracking-tight text-white sm:text-7xl md:text-8xl">
          {branding.logoText}
        </p>
        <h1 className="animate-fade-up-delay max-w-xl font-[family-name:var(--font-display)] text-3xl leading-[0.95] tracking-tight text-white sm:text-4xl md:text-5xl">
          {branding.tagline}
        </h1>
        <p className="animate-fade-up-delay-2 mt-5 max-w-md text-base text-stone-200 sm:text-lg">
          Fire-kissed plates, rotating curb stops, and catering that shows up hungry.
        </p>
        <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap gap-3">
          <Button href="/menu" variant="primary">
            View Menu
          </Button>
          <Button href="/locations" variant="invert">
            Find Us
          </Button>
        </div>
      </div>
    </section>
  );
}
