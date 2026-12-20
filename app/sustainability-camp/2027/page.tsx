import { Navbar } from "@/components/Navbar";
import { SummerCamp2027Page } from "@/components/summer-camp/SummerCamp2027Page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "2027 Sustainability Camp | EcoRise",
  description:
    "Join the waitlist for the 2027 Sustainability Camp. Five weeks of sustainability education, activities, guest speakers, and community projects.",
};

export default function SustainabilityCamp2027RoutePage() {
  return (
    <>
      <Navbar />
      <main>
        <SummerCamp2027Page />
      </main>
    </>
  );
}
