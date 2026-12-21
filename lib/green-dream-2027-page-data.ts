import { sitePhotoUsage } from "@/lib/site-photos";

export const greenDream2027SignupUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSeNrGJ4oDFYIDpdkiAaEaY_1w2njxv6EfqTrzaVwKlsSN5mrw/viewform?usp=publish-editor";

export const greenDream2027PageHero = {
  eyebrow: "Registration Open",
  title: "Green Dream 2027",
  description:
    "Students present ideas for solving environmental problems to a panel of judges. They receive feedback on their projects and compete for funding to bring their ideas to life.",
  signupUrl: greenDream2027SignupUrl,
  signupLabel: "Register Now",
  photo: {
    src: sitePhotoUsage.greenDream2027Hero,
    alt: "Student presenting a Who is Affected project beside trophies and a prize check",
    objectPosition: "center 40%",
  },
} as const;

export const greenDream2027PageFacts = [
  { label: "Dates", value: "To be announced" },
  { label: "Teams", value: "Solo or up to 3" },
  { label: "Cost", value: "Free" },
  { label: "Camp required", value: "No" },
] as const;

export const greenDream2027Categories = {
  heading: "Choose Your Category",
  intro:
    "Students choose Advocacy or Innovation and develop a project that makes their community more sustainable.",
  paths: [
    {
      id: "advocacy",
      title: "Advocacy",
      description:
        "Advocacy projects raise environmental awareness through campaigns, creative work, and community education.",
      examples: [
        "Educational campaigns",
        "Posters and artwork",
        "Photography and videos",
        "Podcasts and poetry",
        "Other projects that raise environmental awareness",
      ],
      judgingCriteria: [
        "Creativity",
        "Educational value",
        "Message clarity",
        "Potential impact",
      ],
      accentClass: "border-orange-200",
      titleClass: "text-orange-700",
      badgeClass: "border border-orange-200 text-orange-800",
      photo: {
        src: sitePhotoUsage.greenDream2027Advocacy,
        alt: "Student in a blazer presenting a Green Dream Challenge project beside a laptop",
        objectPosition: "62% 42%",
        caption: "From the 2026 Green Dream Challenge",
      },
    },
    {
      id: "innovation",
      title: "Innovation",
      description:
        "Innovation projects turn an environmental problem into a practical solution.",
      examples: [
        "Environmental applications",
        "Engineering prototypes",
        "Solar energy solutions",
        "Recycling and waste management devices",
        "Water conservation technologies",
      ],
      judgingCriteria: [
        "Originality",
        "Technical design",
        "Feasibility",
        "Impact",
      ],
      accentClass: "border-sky-200",
      titleClass: "text-sky-800",
      badgeClass: "border border-sky-200 text-sky-800",
      photo: {
        src: sitePhotoUsage.greenDream2027Innovation,
        alt: "Student presenting an innovation prototype with visible wiring at a podium",
        objectPosition: "28% 42%",
        caption: "From the 2026 Green Dream Challenge",
      },
    },
  ],
} as const;

export const greenDream2027Expect = {
  heading: "What to Expect",
  intro:
    "Green Dream Challenge takes students from an idea to a presentation in front of judges.",
  steps: [
    "Register individually or with a team of up to three students.",
    "Choose either Advocacy or Innovation.",
    "Develop a project with support from EcoRise.",
    "Present the project to a panel of judges for five minutes.",
    "Participate in a five-minute Q&A session.",
    "Receive feedback and compete for awards.",
  ],
  photo: {
    src: sitePhotoUsage.greenDream2027Judges,
    alt: "Judges seated at a table taking notes during Green Dream Challenge presentations",
    objectPosition: "center 40%",
    caption: "From the 2026 Green Dream Challenge",
  },
} as const;

export const greenDream2027EventDetails = {
  heading: "Event Details",
  note: "Registration is currently open. The date and location will be announced once they are confirmed.",
  items: [
    { label: "Date", value: "To be announced" },
    { label: "Location", value: "To be announced" },
    { label: "Cost", value: "Free" },
    { label: "Participation", value: "Individual or teams of up to three" },
    { label: "Sustainability Camp attendance", value: "Not required" },
    { label: "Prior experience", value: "Not required" },
  ],
} as const;

export const greenDream2027Prepare = {
  heading: "Prepare for the Challenge",
  description:
    "Need help developing your project? EcoRise offers office hours where students can receive guidance, discuss their ideas, and get feedback as they prepare for Green Dream Challenge.",
  buttonLabel: "Office Hours & FAQs",
  buttonHref: "/office-hours-faqs",
} as const;

export const greenDream2027Awards = {
  heading: "Awards and Recognition",
  body: "Students can receive funding and recognition for their projects. Awards include monetary prizes and Rising Star awards for younger students with outstanding environmental projects.",
  items: [
    {
      title: "Monetary Prizes",
      body: "Students compete for monetary prizes.",
    },
    {
      title: "Rising Star Awards",
      body: "Special recognition for younger students with outstanding environmental projects.",
    },
  ],
  resultsHref: "/green-dream-challenge/2026",
  resultsLabel: "See 2026 winners and results",
  photo: {
    src: sitePhotoUsage.greenDream2027Awards,
    alt: "Green Dream Challenge students holding trophies and prize checks after the awards ceremony",
    objectPosition: "center 42%",
    caption: "From the 2026 Green Dream Challenge",
  },
} as const;

export const greenDream2027Register = {
  heading: "Register for Green Dream Challenge",
  description:
    "Have an idea to solve an environmental problem? Register for Green Dream Challenge and begin developing your project with support from the EcoRise team.",
  aboutHref: "/green-dream-challenge",
  aboutLabel: "About Green Dream",
} as const;
