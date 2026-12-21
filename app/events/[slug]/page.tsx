import { EventRecapPage } from "@/components/events/EventRecapPage";
import { Navbar } from "@/components/Navbar";
import { events, getEventBySlug } from "@/lib/events-data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type EventRouteProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: EventRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    return { title: "Event | EcoRise" };
  }

  return {
    title: `${event.title} | EcoRise`,
    description: event.shortDescription,
  };
}

export default async function EventRoutePage({ params }: EventRouteProps) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main>
        <EventRecapPage event={event} />
      </main>
    </>
  );
}
