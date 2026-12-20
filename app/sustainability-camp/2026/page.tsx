import { Navbar } from "@/components/Navbar";
import { SummerCampPage } from "@/components/summer-camp/SummerCampPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sustainability Camp 2026 | EcoRise",
  description:
    "Our camp brought students together to explore environmental issues, learn from sustainability professionals, and understand how everyday choices impact the environment.",
};

export default function SustainabilityCamp2026RoutePage() {
  return (
    <>
      <Navbar />
      <main>
        <SummerCampPage />
      </main>
    </>
  );
}
