import { EventsPage } from "@/components/events/EventsPage";
import { Navbar } from "@/components/Navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Community Events | EcoRise",
  description:
    "Explore the community events, school presentations, and partnerships through which EcoRise shares its work and brings more students into environmental education.",
};

export default function EventsRoutePage() {
  return (
    <>
      <Navbar />
      <main>
        <EventsPage />
      </main>
    </>
  );
}
