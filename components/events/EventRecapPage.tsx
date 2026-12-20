import { PresentationViewer } from "@/components/events/PresentationViewer";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import {
  eventGalleryPhotos,
  type EcoRiseEvent,
  type EventPhoto,
} from "@/lib/events-data";
import Image from "next/image";
import Link from "next/link";

function RecapPhoto({
  photo,
  preload = false,
  sizes,
}: {
  photo: EventPhoto;
  preload?: boolean;
  sizes: string;
}) {
  return (
    <figure>
      <div
        className={`relative aspect-[3/2] overflow-hidden rounded-2xl shadow-lg ring-1 ring-slate-200/80 ${
          photo.objectFit === "contain" ? "bg-[#f4efe6]" : ""
        }`}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          preload={preload}
          className={photo.objectFit === "contain" ? "object-contain" : "object-cover"}
          style={photo.objectPosition ? { objectPosition: photo.objectPosition } : undefined}
          sizes={sizes}
        />
      </div>
    </figure>
  );
}

function RecapSection({
  heading,
  paragraphs,
  delay,
}: {
  heading: string;
  paragraphs: string[];
  delay: number;
}) {
  return (
    <AnimateOnScroll delay={delay} className="mt-14">
      <h2 className="font-display text-2xl font-bold text-[#1b4332] sm:text-3xl">{heading}</h2>
      <div className="mt-3 h-1 w-16 rounded-full bg-[#1b4332]" />
      <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </AnimateOnScroll>
  );
}

export function EventRecapPage({ event }: { event: EcoRiseEvent }) {
  const gallery = eventGalleryPhotos(event);
  const galleryColumns =
    gallery.length === 1 ? "sm:grid-cols-1" : gallery.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3";

  return (
    <div className="bg-[#fafaf8] pb-20 pt-32 lg:pb-28 lg:pt-36">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <Link
          href="/events"
          className="inline-flex items-center text-sm font-semibold text-[#315630] transition-colors hover:text-ecorise-600"
        >
          <span aria-hidden="true" className="mr-1">
            ←
          </span>
          Back to Events
        </Link>

        <AnimateOnScroll className="mt-8">
          {event.category ? (
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#315630]">
              {event.category}
            </p>
          ) : null}
          <h1 className="mt-3 font-display text-4xl font-bold text-[#1b4332] sm:text-5xl">
            {event.title}
          </h1>
          <div className="mt-4 h-1 w-24 rounded-full bg-[#1b4332]" />

          <div className="mt-6 space-y-1">
            {event.date ? (
              <time className="block text-sm font-semibold text-[#1b4332]">{event.date}</time>
            ) : null}
            {event.location ? (
              <p className="text-sm text-slate-500">{event.location}</p>
            ) : null}
            {event.organizer ? (
              <p className="text-sm text-slate-500">Organized by {event.organizer}</p>
            ) : null}
            {event.attendance ? (
              <p className="text-sm font-semibold text-[#1b4332]">{event.attendance}+ Students</p>
            ) : null}
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.08} className="mt-10">
          <RecapPhoto
            photo={event.coverImage}
            preload
            sizes="(max-width: 1024px) 90vw, 960px"
          />
        </AnimateOnScroll>

        {event.recap.length > 0 ? (
          <RecapSection
            heading="Event recap"
            paragraphs={event.recap}
            delay={0.12}
          />
        ) : null}

        {event.recording ? (
          <AnimateOnScroll delay={0.16} className="mt-14">
            <h2 className="font-display text-2xl font-bold text-[#1b4332] sm:text-3xl">
              Presentation recording
            </h2>
            <div className="mt-3 h-1 w-16 rounded-full bg-[#1b4332]" />
            <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
              EcoRise recorded the {event.title}. Watch the recording here, or open the
              full video in a separate tab.
            </p>
            <div className="mt-8 overflow-hidden rounded-2xl bg-[#fafaf8] shadow-lg ring-1 ring-slate-200/80">
              <div className="flex flex-col gap-3 border-b border-slate-200 bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <p className="text-sm font-semibold text-[#1b4332]">{event.recording.title}</p>
                <a
                  href={event.recording.openHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-semibold text-[#315630] transition-colors hover:text-ecorise-600"
                >
                  {event.recording.openLabel}
                  <span aria-hidden="true" className="ml-1">
                    →
                  </span>
                </a>
              </div>
              <div className="bg-[#1b4332]/5 p-3 sm:p-5">
                <video
                  className="aspect-video w-full rounded-lg bg-black"
                  controls
                  playsInline
                  preload="metadata"
                  poster={event.recording.poster}
                >
                  <source src={event.recording.src} type="video/mp4" />
                  Your browser does not support the video tag. Use the link above to open
                  the full recording.
                </video>
              </div>
            </div>
          </AnimateOnScroll>
        ) : null}

        {event.presentation ? (
          <AnimateOnScroll delay={0.17} className="mt-14">
            <h2 className="font-display text-2xl font-bold text-[#1b4332] sm:text-3xl">
              {event.presentation.slideCount === 1 ? "Presentation slide" : "Presentation slides"}
            </h2>
            <div className="mt-3 h-1 w-16 rounded-full bg-[#1b4332]" />
            <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
              {event.presentation.slideCount === 1
                ? `The slide below is the presentation used during the ${event.title}. Review it here, or open the full presentation in a separate tab.`
                : `The slides below are the presentation used during the ${event.title}. Review them here, or open the full presentation in a separate tab.`}
            </p>
            <div className="mt-8">
              <PresentationViewer
                src={event.presentation.src}
                title={event.presentation.title}
                openHref={event.presentation.openHref}
                openLabel={event.presentation.openLabel}
                slideCount={event.presentation.slideCount}
              />
            </div>
          </AnimateOnScroll>
        ) : null}

        {gallery.length > 0 ? (
          <AnimateOnScroll delay={0.18} className="mt-14">
            <h2 className="font-display text-2xl font-bold text-[#1b4332] sm:text-3xl">
              Event photos
            </h2>
            <div className="mt-3 h-1 w-16 rounded-full bg-[#1b4332]" />
            <div className={`mt-8 grid gap-6 ${galleryColumns}`}>
              {gallery.map((photo) => (
                <RecapPhoto
                  key={photo.src}
                  photo={photo}
                  sizes={
                    gallery.length === 1
                      ? "(max-width: 1024px) 90vw, 960px"
                      : gallery.length === 2
                        ? "(max-width: 640px) 90vw, 460px"
                        : "(max-width: 640px) 90vw, 30vw"
                  }
                />
              ))}
            </div>
          </AnimateOnScroll>
        ) : null}

        {event.links && event.links.length > 0 ? (
          <div className="mt-8 flex flex-wrap gap-4">
            {event.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-[#315630] transition-colors hover:text-ecorise-600"
              >
                {link.label}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
