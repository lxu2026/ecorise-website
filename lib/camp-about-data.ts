import { sitePhotoUsage } from "@/lib/site-photos";
import { campHero, campWeeks } from "@/lib/summer-camp-data";

export const campAboutHero = {
  title: "Sustainability Camp",
  description:
    "A FREE summer program where students explore environmental issues through fun activities, learn from guest speakers, and work together on creative sustainability projects. The camp gives students a chance to learn about sustainability beyond the classroom.",
  photo: {
    src: sitePhotoUsage.summerCampAbout,
    alt: "Sustainability Camp students smiling and raising their hands during a workshop",
  },
} as const;

export const campAboutFacts = [
  { label: "Current Year", value: "2027" },
  { label: "Grades", value: "4–8" },
  { label: "Cost", value: "FREE" },
  { label: "Length", value: "Five weeks" },
  { label: "Location", value: "Public libraries in Naperville" },
] as const;

export const campAboutDetailsPhoto = {
  src: sitePhotoUsage.summerCampAboutDetails,
  alt: "Sustainability Camp students raising their hands during a workshop",
} as const;

export const campAboutDetails = [
  {
    title: "Who can participate?",
    body: "Students in grades 4–8. No prior knowledge of sustainability is required.",
  },
  {
    title: "Cost",
    body: "The program is completely FREE for all participating students.",
  },
  {
    title: "Schedule",
    body: "One session per week for five weeks during the summer.",
  },
  {
    title: "Location",
    body: "Sessions are held at public libraries in Naperville. Locations are announced before each summer.",
  },
  {
    title: "What will students do?",
    body: "Students will explore environmental issues through fun activities, hear from guest speakers, and work together on sustainability projects.",
  },
  {
    title: "Registration",
    body: "Visit the 2027 program page for upcoming dates, registration details, and updates.",
  },
] as const;

export const campAboutWeeklyTopicPhotos = [
  {
    src: sitePhotoUsage.summerCampAboutWeeklyTopics[0],
    alt: "Student decorating a tote bag with clouds and the word Protect",
    objectPosition: "center 45%",
  },
  {
    src: sitePhotoUsage.summerCampAboutWeeklyTopics[1],
    alt: "Sustainability Camp students smiling and working together at a workshop table",
    objectPosition: "center 40%",
  },
] as const;

export const campAboutWeeklyTopics = [
  { week: "Week 1", topic: "Introduction to Sustainability" },
  { week: "Week 2", topic: "The Carbon Cycle" },
  { week: "Week 3", topic: "Climate Change" },
  { week: "Week 4", topic: "Reduce, Reuse, Recycle" },
  { week: "Week 5", topic: "Waste & the Circular Economy" },
] as const;

export const campAboutSpeakersIntro =
  "City leaders, environmental professionals, conservation experts, and state legislators have all spoken to our campers.";

export const campAboutPastCamp = {
  heading: "Past Camp",
  intro:
    "Explore the sessions, speakers, and student projects from our previous camp.",
  title: "Sustainability Camp 2026",
  description:
    "Our inaugural sustainability camp introduced students to environmental challenges through interactive lessons, guest speakers, and community-focused projects.",
  stats: ["5 camp sessions", "8 guest speakers", "110+ students taught"],
  href: "/sustainability-camp/2026",
  photo: {
    src: sitePhotoUsage.summerCampAboutPastCamp,
    alt: "Sustainability Camp students gathered for a group photo",
  },
} as const;

export const campAboutClosing = {
  heading: "Be Part of EcoRise 2027",
  body: "Our next sustainability camp is coming in 2027! Join the waitlist to be among the first to hear when registration opens for students in grades 4–8.",
  buttonLabel: "Join the 2027 Waitlist",
  buttonHref: campHero.registerUrl,
  photo: {
    src: sitePhotoUsage.summerCampAboutClosing,
    alt: "Sustainability Camp students talking and drinking water during a camp session",
  },
} as const;

export const campAboutSpeakers = campWeeks.flatMap((week) =>
  week.guestSpeakers.flatMap((speaker) =>
    speaker.photo
      ? [
          {
            name: speaker.name,
            title: speaker.title,
            photo: speaker.photo,
            session: `2026 Session ${week.week}`,
          },
        ]
      : [],
  ),
);
