import { Navbar } from "@/components/Navbar";
import { CampAboutPage } from "@/components/summer-camp/CampAboutPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sustainability Camp | EcoRise",
  description:
    "Learn what EcoRise Sustainability Camp is, who can join, and how the five-week program works.",
};

export default function SustainabilityCampRoutePage() {
  return (
    <>
      <Navbar />
      <main>
        <CampAboutPage />
      </main>
    </>
  );
}
