import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";
import { getRepositories } from "@/repositories";

export const metadata = pageMetadata(
  "Gallery",
  "Photos of Ann's food, truck, prep, and events. Placeholder Unsplash imagery with lightbox view.",
  "/gallery",
);

export default async function GalleryPage() {
  const images = await getRepositories().content.getGallery();

  return (
    <Section
      eyebrow="Gallery"
      title="On the line & at the curb"
      description="Placeholder photography — replace with owned brand assets. Click any image to enlarge."
    >
      <GalleryGrid images={images} />
    </Section>
  );
}
