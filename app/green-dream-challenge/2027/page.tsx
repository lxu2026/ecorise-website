import { GreenDream2027UpcomingPage } from "@/components/green-dream-challenge/GreenDream2027UpcomingPage";
import { Navbar } from "@/components/Navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Green Dream 2027 | EcoRise",
  description:
    "Register for Green Dream Challenge 2027. Choose Advocacy or Innovation, prepare a project with EcoRise, and present it to a panel of judges.",
};

export default function GreenDream2027RoutePage() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <GreenDream2027UpcomingPage />
      </main>
    </>
  );
}
