import { InTheNews } from "@/components/InTheNews";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Button } from "@/components/ui/Button";
import {
  eventHasRecap,
  events,
  eventsPageContent,
  eventsPartnershipsContent,
  type EcoRiseEvent,
} from "@/lib/events-data";
import Image from "next/image";
import Link from "next/link";

function EventCard({ event, delay }: { event: EcoRiseEvent; delay: number }) {
  const recapHref = `/events/${event.slug}`;
  const hasRecap = eventHasRecap(event);

  const card = (
    <article className="flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-white shadow-[0_8px_40px_rgba(27,67,50,0.08)] ring-1 ring-slate-100 transition-shadow duration-300 group-hover:shadow-[0_12px_44px_rgba(27,67,50,0.12)]">
      <div
        className={`relative aspect-[3/2] overflow-hidden ${
          event.coverImage.frameClassName ?? ""
        }`}
      >
        <Image
          src={event.coverImage.src}
          alt={event.coverImage.alt}
          fill
          className={`${
            event.coverImage.objectFit === "contain" ? "object-contain" : "object-cover"
          } transition-transform duration-500 group-hover:scale-[1.03]`}
          style={
            event.coverImage.objectPosition
              ? { objectPosition: event.coverImage.objectPosition }
              : undefined
          }
          sizes="(max-width: 768px) 90vw, 560px"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="font-display text-2xl font-bold leading-tight text-[#1b4332] transition-colors group-hover:text-ecorise-600">
          {event.title}
        </h2>

        <div className="mt-auto pt-3">
          <div className="space-y-1">
            {event.date ? (
              <time className="block text-sm font-semibold leading-5 text-[#1b4332]">
                {event.date}
              </time>
            ) : null}
            {event.location ? (
              <p className="text-sm leading-5 text-slate-500">{event.location}</p>
            ) : null}
            {event.attendance ? (
              <p className="pt-1 text-sm font-semibold leading-5 text-[#315630]">
                {event.attendance}+ Students
              </p>
            ) : null}
          </div>

          {hasRecap ? (
            <span className="mt-5 inline-flex items-center text-sm font-semibold text-[#315630] transition-colors group-hover:text-ecorise-600">
              View Recap
              <span aria-hidden="true" className="ml-1">
                →
              </span>
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );

  return (
    <AnimateOnScroll delay={delay} className="h-full">
      {hasRecap ? (
        <Link
          href={recapHref}
          className="group block h-full rounded-[1.5rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b4332]"
        >
          {card}
        </Link>
      ) : (
        card
      )}
    </AnimateOnScroll>
  );
}

export function EventsPage() {
  return (
    <div className="bg-[#fafaf8]">
      <section className="border-b border-slate-100 bg-white pb-12 pt-32 lg:pb-14 lg:pt-36">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <h1 className="font-display text-4xl font-bold text-[#1b4332] sm:text-5xl">
            {eventsPageContent.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            {eventsPageContent.description}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2 lg:px-8">
          {events.map((event, index) => (
            <EventCard key={event.slug} event={event} delay={index * 0.06} />
          ))}
        </div>
      </section>

      <InTheNews />

      <section className="border-t border-slate-200 bg-[#fafaf8] py-14 lg:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
              {eventsPartnershipsContent.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {eventsPartnershipsContent.description}
            </p>
          </div>
          <Button
            href={eventsPartnershipsContent.buttonHref}
            variant="primary"
            size="lg"
            className="w-full shrink-0 sm:w-auto"
          >
            {eventsPartnershipsContent.buttonLabel}
          </Button>
        </div>
      </section>
    </div>
  );
}
