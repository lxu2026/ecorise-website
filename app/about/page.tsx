import { AboutPageContent } from "@/components/about/AboutPageContent";
import { Navbar } from "@/components/Navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | EcoRise",
  description:
    "Learn about EcoRise, our mission, and the team behind our environmental education programs.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="bg-ecorise-mint">
        <AboutPageContent />
      </main>
    </>
  );
}
