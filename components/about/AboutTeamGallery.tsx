import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Button } from "@/components/ui/Button";
import {
  aboutTeamFeaturedPhoto,
  aboutTeamGalleryContent,
  aboutTeamGalleryPhotos,
  aboutVolunteerContent,
  type AboutTeamPhoto,
} from "@/lib/about-team-gallery-data";
import Image from "next/image";

function TeamPhoto({
  photo,
  sizes,
}: {
  photo: AboutTeamPhoto;
  sizes: string;
}) {
  return (
    <figure>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        className="h-auto w-full rounded-2xl shadow-md ring-1 ring-slate-200/80"
        sizes={sizes}
      />
    </figure>
  );
}

export function AboutTeamGallery() {
  return (
    <>
    <section className="bg-[#fafaf8] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimateOnScroll className="mx-auto mb-12 flex max-w-4xl flex-col items-center text-center">
          <h2 className="text-4xl font-bold text-[#1b4332] sm:text-5xl">
            {aboutTeamGalleryContent.title}
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <TeamPhoto
            photo={aboutTeamFeaturedPhoto}
            sizes="(max-width: 1280px) 92vw, 1200px"
          />
        </AnimateOnScroll>

        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          {aboutTeamGalleryPhotos.map((photo, index) => (
            <AnimateOnScroll key={photo.src} delay={index * 0.05}>
              <TeamPhoto
                photo={photo}
                sizes="(max-width: 640px) 92vw, (max-width: 1280px) 46vw, 580px"
              />
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-[#e7f2e4] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimateOnScroll className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
            {aboutVolunteerContent.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            {aboutVolunteerContent.description}
          </p>
          <div className="mt-8">
            <Button href={aboutVolunteerContent.formUrl} variant="primary" size="lg">
              {aboutVolunteerContent.buttonLabel}
            </Button>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
    </>
  );
}
