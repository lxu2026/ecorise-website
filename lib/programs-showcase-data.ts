import { sitePhotoUsage } from "@/lib/site-photos";

export type ProgramShowcaseCard = {
  title: string;
  href: string;
  image: string;
  hoverDescription: string;
  objectPosition?: string;
};

export const programShowcaseCards: ProgramShowcaseCard[] = [
  {
    title: "Sustainability Camp",
    href: "/sustainability-camp",
    image: sitePhotoUsage.programCards.summerCamp,
    objectPosition: "62% 42%",
    hoverDescription:
      "A FREE, five-week program for students in grades 4–8. Through lessons, activities, and guest speakers, students explore environmental issues, learn about sustainability, and develop their own ideas for a more sustainable community.",
  },
  {
    title: "Green Dream Challenge",
    href: "/green-dream-challenge",
    image: sitePhotoUsage.programCards.greenDream,
    objectPosition: "center 35%",
    hoverDescription:
      "Students present their ideas for solving environmental problems to a panel of professional judges. They receive feedback on their projects and compete for funding to bring their ideas to life. Students can participate individually or in teams of up to three.",
  },
  {
    title: "Office Hours",
    href: "/office-hours-faqs",
    image: sitePhotoUsage.programCards.officeHours,
    objectPosition: "center 40%",
    hoverDescription:
      "Working on a sustainability project? Stop by our office hours at local libraries to get help with your ideas, ask questions, and work through challenges. Check our schedule for upcoming dates. Spots are available on a first-come, first-served basis.",
  },
];

export const missionFullText =
  "At EcoRise, we believe students should have the opportunity to do more than learn about environmental issues. They should have the resources and support to address them. Through sustainability education, student projects, and community partnerships, we help K–12 students develop the knowledge, skills, and confidence to address environmental issues in their schools and communities.";

export const missionShortText =
  "EcoRise provides K–12 students with sustainability education, project support, and community partnerships.";

export { missionCarouselPhotos } from "@/lib/site-photos";
export type { MissionCarouselPhoto } from "@/lib/site-photos";
