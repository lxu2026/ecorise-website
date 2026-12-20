import { gdcJudges, gdcProjectPaths } from "@/lib/green-dream-challenge-data";
import { greenDream2027SignupUrl } from "@/lib/green-dream-2027-page-data";
import { sitePhotoUsage } from "@/lib/site-photos";

export const greenDreamAboutHero = {
  title: "Green Dream Challenge",
  description:
    "The Green Dream Challenge gives students the opportunity to identify environmental problems in their community and develop creative solutions of their own.",
  buttonLabel: "How It Works ↓",
  buttonHref: "#how-it-works",
  secondaryButtonLabel: "Explore Green Dream 2027 →",
  secondaryButtonHref: "/green-dream-challenge/2027",
  photo: {
    src: sitePhotoUsage.greenDreamAboutHero,
    alt: "Student presenting a Green Dream Challenge project beside a resources slide",
    objectPosition: "center 40%",
  },
} as const;

export const greenDreamAboutOverview = {
  eyebrow: "The Competition",
  titlePrefix: "What is",
  titleAccent: "Green Dream Challenge",
  titleSuffix: "?",
  cardHeading: "Welcome to Green Dream Challenge!",
  body: "Green Dream Challenge gives students a stage to present environmental projects, from advocacy campaigns to innovation builds, and get real feedback from mentors and judges.",
} as const;

export const greenDreamAboutSteps = [
  {
    title: "Identify a Problem",
    body: "Choose an environmental issue that matters to you.",
    photo: {
      src: sitePhotoUsage.greenDreamAboutSteps[0],
      alt: "Students looking at a See Green, Live Green, Protect Naperville presentation on a laptop",
      objectPosition: "center 40%",
    },
  },
  {
    title: "Develop a Solution",
    body: "Research the issue and design a practical response.",
    photo: {
      src: sitePhotoUsage.greenDreamAboutSteps[1],
      alt: "Two students working together on a laptop at a conference table",
      objectPosition: "center 35%",
    },
  },
  {
    title: "Present Your Project",
    body: "Share your solution with a panel of judges.",
    photo: {
      src: sitePhotoUsage.greenDreamAboutSteps[2],
      alt: "Student presenting a project about packaging and supporting a farmer",
      objectPosition: "center 30%",
    },
  },
] as const;

export const greenDreamAboutCategories = {
  heading: "Advocacy and Innovation",
  intro:
    "Students choose one project path and build a solution that makes their community more sustainable.",
  paths: gdcProjectPaths,
} as const;

export const greenDreamAboutFormat = {
  heading: "Competition Format",
  intro:
    "Students present their environmental projects and answer questions from the judges.",
  cards: [
    {
      id: "participation",
      icon: "people" as const,
      title: "Participation",
      bullets: [
        "Students can compete individually or in teams of up to 3.",
        "Ideas range from community campaigns to prototypes.",
      ],
    },
    {
      id: "presentations",
      icon: "clock" as const,
      title: "Presentations",
      bullets: [
        "Each team has a 5-minute presentation.",
        "Judges then have 5 minutes of Q&A with the team.",
      ],
    },
  ],
} as const;

export const greenDreamAboutJudging = {
  heading: "Judging",
  intro:
    "Students present their environmental solutions to professional judges and student leaders, who evaluate their projects and provide feedback.",
  photo: {
    src: sitePhotoUsage.greenDreamAboutShowcase,
    alt: "Judges listening and taking notes during Green Dream Challenge presentations",
    objectPosition: "center 40%",
  },
  groups: [
    {
      id: "professionals",
      heading: "Professionals",
      body: "Professionals score presentations with real-world sustainability experience.",
    },
    {
      id: "student-leaders",
      heading: "Student Leaders",
      body: "Student peers and scholars help score presentations alongside the panel.",
    },
  ],
} as const;

export const greenDreamAboutJudgesIntro =
  "Environmental professionals, industry experts, and student leaders serve as judges for the Green Dream Challenge.";

export const greenDreamAboutJudges = gdcJudges.groups.flatMap((group) =>
  group.judges.flatMap((judge) =>
    judge.imageSrc
      ? [
          {
            name: judge.name,
            title: judge.title,
            photo: judge.imageSrc,
            role: judge.badge,
          },
        ]
      : [],
  ),
);

export const greenDreamAboutAwards = {
  heading: "Awards and Recognition",
  intro:
    "Winners are celebrated with trophies, medals, and cash awards. Recognition also includes Rising Star awards.",
  items: [
    {
      id: "monetary",
      title: "Monetary Prizes",
      body: "Students compete for monetary prizes.",
    },
    {
      id: "rising-star",
      title: "Rising Star Awards",
      body: "Special recognition for younger students with outstanding environmental projects.",
    },
  ],
} as const;

export const greenDreamAboutPast = {
  heading: "Past Challenge",
  title: "Green Dream 2026",
  description:
    "In 2026, students presented environmental projects to judges, received feedback, and shared solutions for their communities.",
  href: "/green-dream-challenge/2026",
  linkLabel: "View Green Dream 2026",
  photo: {
    src: sitePhotoUsage.greenDreamAboutPast,
    alt: "BuzBomb team presenting their pollinator project at Green Dream Challenge",
    objectPosition: "center 40%",
  },
} as const;

export const greenDreamAboutClosing = {
  heading: "Green Dream 2027",
  body: "The next Green Dream Challenge is coming in 2027. Sign up to participate in the upcoming challenge.",
  buttonLabel: "Register Now",
  buttonHref: greenDream2027SignupUrl,
} as const;
