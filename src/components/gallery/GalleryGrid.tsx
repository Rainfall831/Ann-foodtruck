import type { GalleryImage } from "@/types";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  return (
    <div className="dishes">
      {images.map((image) => (
        <article key={image.id}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.src} alt={image.alt} />
          <h3>{image.caption ?? image.alt}</h3>
        </article>
      ))}
    </div>
  );
}
