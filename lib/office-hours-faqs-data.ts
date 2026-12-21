export const officeHoursHero = {
  title: ["Office", "Hours"],
  description:
    "Visit us during office hours for guidance, feedback, and support on your sustainability project. View the schedule below to find an upcoming session at a local library.",
  scheduleHref: "#office-hours",
  faqsHref: "#faqs",
};

export const officeHoursSchedule = {
  eyebrow: "Live Schedule",
  title: "Office Hours Schedule",
  description:
    "The preview below updates automatically whenever we change the schedule. Spots are limited and first-come, first-served.",
  locations: [
    { name: "95th Street Library", color: "#4a7c44" },
    { name: "Drop-in mentorship", color: "#ca8a04" },
  ],
  sheetEditUrl:
    "https://docs.google.com/spreadsheets/d/1W-_dEzlLDpQ63LwF3eQXvaBQwa-ByD07TWt7ZegUkes/edit?gid=2018078811#gid=2018078811",
  sheetPreviewUrl:
    "https://docs.google.com/spreadsheets/d/1W-_dEzlLDpQ63LwF3eQXvaBQwa-ByD07TWt7ZegUkes/preview?gid=2018078811#gid=2018078811",
  signupUrl:
    "https://docs.google.com/spreadsheets/d/1W-_dEzlLDpQ63LwF3eQXvaBQwa-ByD07TWt7ZegUkes/edit?gid=2018078811#gid=2018078811",
};

/** Total drop-in mentorship hours hosted to date. Update this as hours grow. */
export const officeHoursTotal = {
  value: 67,
  label: "Hours of Mentorship",
  description: "Drop-in office hours hosted for EcoRise students so far.",
};

export const officeHoursPolicy = {
  eyebrow: "Before You Attend",
  title: "Office Hours Guidelines",
  description:
    "To make sure every student gets the most out of office hours and arrives prepared, please follow the guidelines below.",
  cards: [
    {
      number: 1,
      title: "Advance Submission",
      intro:
        "Email ecorisenfp@gmail.com at least 24 hours before your scheduled session with:",
      bullets: [
        "At least three specific questions you would like to discuss.",
        "Any project ideas, updates, or materials you would like feedback on.",
      ],
      note: "This allows our mentors to review your questions and prepare for the session.",
    },
    {
      number: 2,
      title: "Session Confirmation",
      intro:
        "Email ecorisenfp@gmail.com at least 12 hours before your scheduled session to confirm your attendance.",
      bullets: [],
      note: "If we do not receive confirmation, your session may be cancelled.",
    },
    {
      number: 3,
      title: "Office Hours Format",
      intro: "EcoRise office hours are held in person at local libraries.",
      bullets: [],
      note: "Students can attend to brainstorm ideas, receive project feedback, or refine their existing work. Refer to the schedule above for upcoming dates, times, and locations.",
    },
    {
      number: 4,
      title: "Green Dream Challenge Participants",
      intro:
        "Students participating in the Green Dream Challenge are expected to attend office hours as part of their competition preparation.",
      bullets: [],
      note: "Sessions provide an opportunity to receive feedback, strengthen project proposals, and prepare for the competition.",
    },
  ],
  footer:
    "If any of these policies are not followed, we reserve the right to cancel your request.",
};

type OfficeHoursFaqItem = {
  question: string;
  answer: string;
};

const officeHoursFaqCategories = [
  {
    title: "General",
    items: [
      {
        question: "What is EcoRise?",
        answer:
          "EcoRise is a Naperville-based nonprofit that provides free environmental education for K–12 students. Through Sustainability Camp, office hours, and Green Dream Challenge, students turn sustainability ideas into projects with mentorship and learning.",
      },
      {
        question: "Are EcoRise programs free?",
        answer:
          "Yes. EcoRise programs, including Sustainability Camp, office hours, and Green Dream Challenge participation, are free for students and families.",
      },
      {
        question: "How can I stay updated on upcoming events?",
        answer:
          "Follow program updates on our website, check this page for the live office hours schedule, and watch your email after you register. You can also reach us anytime at ecorisenfp@gmail.com.",
      },
    ],
  },
  {
    title: "Sustainability Camp",
    items: [
      {
        question: "What is Sustainability Camp?",
        answer:
          "Sustainability Camp is a free summer program for students in grades 4–8. Students explore environmental issues through activities, learn from guest speakers, and work together on sustainability projects, including pathways into Green Dream Challenge.",
      },
      {
        question: "Who can attend?",
        answer:
          "Students in grades 4–8 can attend. No prior knowledge of sustainability is required.",
      },
      {
        question: "Does my child need prior experience?",
        answer:
          "No. Students do not need prior sustainability, science, or competition experience. No prior knowledge of sustainability is required.",
      },
      {
        question: "What should my child bring?",
        answer:
          "Bring curiosity, a water bottle, and any notes or materials related to their idea. A laptop or notebook is helpful but not required.",
      },
    ],
  },
  {
    title: "Green Dream Challenge",
    items: [
      {
        question: "What is the Green Dream Challenge?",
        answer:
          "Green Dream Challenge is EcoRise’s student competition where participants create advocacy or innovation projects that make their community more sustainable. Students can compete individually or in teams of up to 3 and present to mentors and judges.",
      },
      {
        question: "How do I register?",
        answer:
          "Register through the Green Dream Challenge sign-up form on our website. Office hours sign-up is separate using the live schedule above.",
      },
      {
        question: "Do I need to attend Sustainability Camp to compete?",
        answer:
          "No. Green Dream Challenge is open to students whether or not they attended Sustainability Camp. Camp is a useful way to prepare, but it is not required. Students can use office hours for mentorship, and camp participants often use those sessions to keep building their projects.",
      },
      {
        question: "What are the competition tracks?",
        answer:
          "There are two tracks. Advocacy includes educational campaigns, posters and artwork, photography and videos, podcasts and poetry, and other projects that raise environmental awareness. Innovation includes environmental applications, engineering prototypes, solar energy solutions, recycling and waste management devices, water conservation technologies, and other sustainability solutions.",
      },
      {
        question: "Can I compete individually or as part of a team?",
        answer:
          "Yes. Students can compete individually or in teams of up to 3 members in Green Dream Challenge.",
      },
      {
        question: "What if I can’t present live on competition day?",
        answer:
          "A video submission option is available if you cannot present in person. For the 2026 event, videos needed to be submitted by July 29th. Future dates will be posted with registration details.",
      },
    ],
  },
  {
    title: "Office Hours",
    items: [
      {
        question: "What are office hours?",
        answer:
          "Office hours are drop-in mentorship sessions where students get feedback, ask questions, and improve their sustainability projects. Spots are limited and first-come, first-served.",
      },
      {
        question: "Do I need a finished project to attend?",
        answer:
          "No. You do not need a finished idea. Come to brainstorm, refine your concept, or get help choosing between Advocacy and Innovation.",
      },
      {
        question: "How do I sign up?",
        answer:
          "Use the live schedule above to find an open session and follow the sign-up instructions listed there. Email ecorisenfp@gmail.com 24 hours before your session with your questions and materials.",
      },
      {
        question: "Can I attend virtually?",
        answer:
          "Office hours are held in person at local libraries.",
      },
      {
        question: "Where are sessions held?",
        answer:
          "We host sessions at local libraries such as the 95th Street Library in Naperville. Exact dates, times, and locations are always listed on the live schedule above.",
      },
    ],
  },
] as const;

export const officeHoursFaqs = {
  eyebrow: "Got Questions?",
  title: "Frequently Asked Questions",
  description:
    "Find answers about EcoRise programs, registration, and office hours.",
  categories: officeHoursFaqCategories,
  items: officeHoursFaqCategories.flatMap((category): OfficeHoursFaqItem[] =>
    category.items.map((item) => ({
      question: item.question,
      answer: item.answer,
    })),
  ),
};

export const officeHoursContact = {
  title: "Still have questions?",
  description:
    "We're here to help. Reach out anytime with questions about our programs.",
  email: "ecorisenfp@gmail.com",
};
