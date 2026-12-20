import {
  eventPhotos,
  events,
  eventsPageContent,
  type EcoRiseEvent,
  type EventPhoto,
} from "@/lib/events-data";

export type CommunityRecapPhoto = EventPhoto;

export type CommunityRecap = {
  id: string;
  eyebrow: string;
  title: string;
  date?: string;
  location: string;
  studentsReached?: number;
  paragraphs: string[];
  photos: CommunityRecapPhoto[];
};

function toCommunityRecap(event: EcoRiseEvent): CommunityRecap {
  return {
    id: event.slug,
    eyebrow: event.category ?? "Event Recap",
    title: event.title,
    date: event.date,
    location: event.location ?? "",
    studentsReached: event.attendance,
    paragraphs: event.recap,
    photos: eventPhotos(event),
  };
}

export const communityRecapsContent = {
  title: eventsPageContent.title,
  subtitle: eventsPageContent.description,
} as const;

export const communityRecaps: CommunityRecap[] = events.map(toCommunityRecap);
