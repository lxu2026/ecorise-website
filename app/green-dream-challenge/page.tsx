import { GreenDreamAboutPage } from "@/components/green-dream-challenge/GreenDreamAboutPage";
import { Navbar } from "@/components/Navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Green Dream | Green Dream Challenge | EcoRise",
  description:
    "The Green Dream Challenge gives students the opportunity to identify environmental problems in their community and develop creative solutions of their own.",
};

export default function GreenDreamChallengeRoutePage() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <GreenDreamAboutPage />
      </main>
    </>
  );
}
