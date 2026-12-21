import { Navbar } from "@/components/Navbar";
import { Sponsors } from "@/components/Sponsors";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sponsors | EcoRise",
  description:
    "Meet EcoRise sponsors and explore sponsorship opportunities that support environmental education for students.",
};

export default function SponsorsPage() {
  return (
    <>
      <Navbar />
      <main>
        <Sponsors />
      </main>
    </>
  );
}
