import Image from "next/image";
import { GALLERY_IMAGES } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import CTAButton from "./CTAButton";
import FadeIn from "./FadeIn";

export default function ProjectsPreview() {
  const images = GALLERY_IMAGES;

  return (
    <section className="bg-ivory px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-16 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            label="Portfolio"
            title="Selected Properties"
            subtitle="A collection of spaces designed for extraordinary stays."
          />
          <FadeIn delay={0.2}>
            <CTAButton href="/projects" variant="secondary">
              View All Projects
            </CTAButton>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-6 sm:gap-5">
          <FadeIn className="sm:col-span-4 sm:row-span-2">
            <figure className="group relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/11]">
              <Image
                src={images[0].src}
                alt={images[0].alt}
                fill
                sizes="(min-width: 640px) 66vw, 100vw"
                className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                data-cursor="explore"
                data-cursor-label="explore"
              />
              <figcaption className="absolute bottom-5 left-5 text-[11px] font-medium uppercase tracking-[0.25em] text-ivory drop-shadow">
                {images[0].caption}
              </figcaption>
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </figure>
          </FadeIn>

          <FadeIn delay={0.1} className="sm:col-span-2">
            <figure className="group relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={images[1].src}
                alt={images[1].alt}
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                data-cursor="explore"
                data-cursor-label="explore"
              />
              <figcaption className="absolute bottom-5 left-5 text-[11px] font-medium uppercase tracking-[0.25em] text-ivory drop-shadow">
                {images[1].caption}
              </figcaption>
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </figure>
          </FadeIn>

          <FadeIn delay={0.15} className="sm:col-span-2">
            <figure className="group relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={images[2].src}
                alt={images[2].alt}
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                data-cursor="explore"
                data-cursor-label="explore"
              />
              <figcaption className="absolute bottom-5 left-5 text-[11px] font-medium uppercase tracking-[0.25em] text-ivory drop-shadow">
                {images[2].caption}
              </figcaption>
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </figure>
          </FadeIn>

          <FadeIn delay={0.2} className="sm:col-span-3">
            <figure className="group relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={images[3].src}
                alt={images[3].alt}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                data-cursor="explore"
                data-cursor-label="explore"
              />
              <figcaption className="absolute bottom-5 left-5 text-[11px] font-medium uppercase tracking-[0.25em] text-ivory drop-shadow">
                {images[3].caption}
              </figcaption>
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </figure>
          </FadeIn>

          <FadeIn delay={0.25} className="sm:col-span-3">
            <figure className="group relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={images[4].src}
                alt={images[4].alt}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                data-cursor="explore"
                data-cursor-label="explore"
              />
              <figcaption className="absolute bottom-5 left-5 text-[11px] font-medium uppercase tracking-[0.25em] text-ivory drop-shadow">
                {images[4].caption}
              </figcaption>
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </figure>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
