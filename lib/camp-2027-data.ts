import { sitePhotoUsage } from "@/lib/site-photos";
import { campHero } from "@/lib/summer-camp-data";

export const camp2027Hero = {
  eyebrow: "Waitlist Open",
  title: "2027 Sustainability Camp",
  descriptionLines: [
    "Join EcoRise for a summer of sustainability education,",
    "interactive activities, guest speakers, and community-focused",
    "projects.",
  ],
  registerUrl: campHero.registerUrl,
  registerLabel: "Join the Waitlist",
  photo: {
    src: sitePhotoUsage.summerCamp2027Hero,
    alt: "Camp students and a mentor working together at a workshop table",
  },
} as const;

export const camp2027Details = [
  "Grades 4–8",
  "Free Participation",
  "5 Weekly Sessions",
  "Naperville, IL",
] as const;

export const camp2027Expectations = [
  {
    title: "Sustainability Education",
    body: "Explore environmental topics through interactive lessons and activities.",
    photo: {
      src: sitePhotoUsage.summerCamp2027Expectations[0],
      alt: "Sustainability Camp student smiling while working in a notebook",
      objectPosition: "center 35%",
    },
  },
  {
    title: "Guest Speakers",
    body: "Learn directly from professionals, community leaders, and environmental advocates.",
    photo: {
      src: sitePhotoUsage.summerCamp2027Expectations[1],
      alt: "Guest speaker presenting to Sustainability Camp students",
      objectPosition: "62% 38%",
    },
  },
  {
    title: "Community Projects",
    body: "Work with other students to develop solutions to environmental challenges.",
    photo: {
      src: sitePhotoUsage.summerCamp2027Expectations[2],
      alt: "Sustainability Camp students working together at a workshop table",
      objectPosition: "center 55%",
    },
  },
] as const;

export const camp2027Schedule = {
  heading: "2027 Camp Schedule",
  body: "The schedule and session topics will be announced soon.",
} as const;

export const camp2027GreenDream = {
  heading: "Green Dream Challenge",
  body: "Students can apply what they learn at camp to develop solutions to environmental problems in their community and present those ideas through Green Dream Challenge.",
  buttonLabel: "Explore Green Dream",
  href: "/green-dream-challenge",
  photo: {
    src: sitePhotoUsage.summerCamp2027GreenDream,
    alt: "Students presenting a Green Dream Challenge project",
    objectPosition: "center center",
  },
} as const;

export const camp2027Waitlist = {
  heading: "Join the Waitlist",
  body: "Join the waitlist to hear when registration opens for the 2027 sustainability camp.",
  buttonLabel: "Join the Waitlist",
  href: campHero.registerUrl,
} as const;
