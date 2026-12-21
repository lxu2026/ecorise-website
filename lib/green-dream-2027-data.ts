import {
  gdcAboutPhoto,
  gdcPrizes,
  gdcProjectPaths,
  gdcSteps,
  gdcWinners,
} from "@/lib/green-dream-challenge-data";
import { officeHoursFaqs } from "@/lib/office-hours-faqs-data";

export const greenDream2027Hero = {
  eyebrow: "Green Dream Challenge",
  title: "How It Works",
  description:
    "Students present ideas for solving environmental problems to a panel of judges. They receive feedback on their projects and compete for funding to bring their ideas to life.",
  note: "It is free to enter, and students do not have to attend Sustainability Camp to compete.",
  signupUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSeNrGJ4oDFYIDpdkiAaEaY_1w2njxv6EfqTrzaVwKlsSN5mrw/viewform?usp=publish-editor",
  signupLabel: "Register Now",
  photo: {
    src: gdcAboutPhoto.src,
    alt: gdcAboutPhoto.alt,
  },
} as const;

export const greenDream2027Facts = [
  { label: "Teams", value: "Solo or up to 3" },
  { label: "Tracks", value: "Advocacy or Innovation" },
  { label: "2026 pitch", value: "5 minutes, then questions" },
  { label: "2026 prizes", value: "$750 for the top five" },
  { label: "Cost", value: "Free" },
] as const;

export const greenDream2027Steps = gdcSteps;

export const greenDream2027Tracks = gdcProjectPaths;

export const greenDream2027Prizes = gdcPrizes;

export const greenDream2027Past = {
  year: "2026",
  href: "/green-dream-challenge/2026",
  title: "Green Dream Challenge 2026",
  detail: "August 1, 2026 · Benedictine University · 60+ competitors",
  winner: `${gdcWinners.firstPlace.projectName}, ${gdcWinners.firstPlace.teamNames}`,
  photo: {
    src: "/images/green-dream/hero-carousel-1.jpg",
    alt: "Green Dream Challenge winners and organizers posing with trophies and prize checks",
  },
} as const;

const faqQuestions = [
  "What is the Green Dream Challenge?",
  "Do I need to attend Sustainability Camp to compete?",
  "What are the competition tracks?",
  "Can I compete individually or as part of a team?",
  "Are EcoRise programs free?",
] as const;

export type GreenDream2027Faq = {
  question: string;
  answer: string;
};

export const greenDream2027Faqs: GreenDream2027Faq[] = faqQuestions.map(
  (question) => {
    const item = officeHoursFaqs.items.find((faq) => faq.question === question);
    if (!item) {
      throw new Error(`Missing FAQ: ${question}`);
    }
    return {
      question: item.question,
      answer: item.answer,
    };
  },
);
