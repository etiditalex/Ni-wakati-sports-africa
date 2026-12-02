import GalleryGrid from "@/components/GalleryGrid";
import { gallery, photos } from "@/lib/photos";

export const metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <div className="gallery-page">
      <section className="gallery-hero">
        <img src={photos.pitch.src} alt="" />
        <h1>A glimpse of Ni-Wakati</h1>
      </section>
      <GalleryGrid items={gallery} />
    </div>
  );
}
