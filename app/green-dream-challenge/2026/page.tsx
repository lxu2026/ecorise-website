import { GreenDreamChallengePage } from "@/components/green-dream-challenge/GreenDreamChallengePage";
import { Navbar } from "@/components/Navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Green Dream Challenge 2026 | EcoRise",
  description:
    "Students presented environmental solutions, received expert feedback, and competed for funding to bring their ideas to life.",
};

export default function GreenDreamChallenge2026RoutePage() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <GreenDreamChallengePage />
      </main>
    </>
  );
}
