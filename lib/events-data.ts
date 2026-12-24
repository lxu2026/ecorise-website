import { sitePhotoUsage } from "@/lib/site-photos";

export type EventPhoto = {
  src: string;
  alt: string;
  caption?: string;
  objectPosition?: string;
  objectFit?: "cover" | "contain";
  frameClassName?: string;
  aspectClassName?: string;
};

export type EventLink = {
  label: string;
  href: string;
};

export type EventPresentation = {
  title: string;
  src: string;
  openHref: string;
  openLabel: string;
  slideCount?: number;
};

export type EventRecording = {
  href: string;
  label: string;
};

export type EcoRiseEvent = {
  slug: string;
  title: string;
  date?: string;
  location?: string;
  category?: string;
  organizer?: string;
  shortDescription: string;
  recap: string[];
  presentation?: EventPresentation;
  recording?: EventRecording;
  coverImage: EventPhoto;
  additionalImages?: EventPhoto[];
  attendance?: number;
  links?: EventLink[];
};

export const eventsPageContent = {
  title: "Community Events",
  description:
    "Explore the community events, school presentations, and partnerships through which EcoRise shares its work and brings more students into environmental education.",
} as const;

export const eventsPartnershipsContent = {
  title: "Community Partnerships",
  description:
    "EcoRise welcomes opportunities to collaborate with schools, nonprofits, and community organizations on initiatives that advance environmental education, youth advocacy, and community engagement.",
  buttonLabel: "Contact Us",
  buttonHref: "mailto:ecorisenfp@gmail.com",
} as const;

const waubonsiePhotos = {
  opening: {
    src: sitePhotoUsage.eventsWaubonsie[0],
    alt: "EcoRise presenters opening the Waubonsie Environmental Society Talk in front of the Inspiring Youth, Building Sustainability slide",
    caption:
      "EcoRise presenters open the Waubonsie Environmental Society Talk with the title slide, Inspiring Youth. Building Sustainability.",
    objectPosition: "center 42%",
  },
  whoWeAre: {
    src: sitePhotoUsage.eventsWaubonsie[1],
    alt: "An EcoRise presenter speaking beside the Who We Are slide during the Waubonsie Environmental Society visit",
    caption:
      "An EcoRise presenter reviews the Who We Are slide with Waubonsie Environmental Society students.",
    objectPosition: "center 40%",
  },
  thanks: {
    src: sitePhotoUsage.eventsWaubonsie[2],
    alt: "Two EcoRise presenters standing in front of the Thanks for Having Us slide at Waubonsie Valley High School",
    caption:
      "EcoRise presenters close the visit in front of the Thanks for Having Us slide at Waubonsie Valley High School.",
    objectPosition: "center 40%",
  },
} as const;

const nvecoPhotos = {
  classroom: {
    src: sitePhotoUsage.aboutNveco[0],
    alt: "EcoRise presenters speaking to Neuqua Valley students during the NVeco visit, with a Who We Are slide on the screen",
    caption:
      "EcoRise presenters introduce the organization to NVeco students with the Who We Are slide.",
    objectPosition: "center center",
  },
  presenters: {
    src: sitePhotoUsage.aboutNveco[1],
    alt: "Two EcoRise presenters in front of a Who We Are slide at Neuqua Valley High School",
    caption:
      "Two EcoRise presenters stand with the Who We Are slide during the NVeco visit at Neuqua Valley High School.",
    objectPosition: "center center",
  },
  taboo: {
    src: sitePhotoUsage.aboutNveco[2],
    alt: "NVeco students participating in Environmental Taboo, with the Endangered Species slide on the screen",
    caption:
      "NVeco students take part in Environmental Taboo during the Endangered Species round.",
    objectPosition: "center center",
  },
  greenDream: {
    src: sitePhotoUsage.aboutNveco[3],
    alt: "An EcoRise presenter speaking to the class with the Green Dream Challenge slide behind him",
    caption:
      "An EcoRise presenter shares the Green Dream Challenge slide, including the Benedictine University pitch competition and $1000+ in cash prizes.",
    objectPosition: "center center",
  },
  presenterClose: {
    src: sitePhotoUsage.aboutNveco[4],
    alt: "An EcoRise presenter speaking to NVeco students beside the classroom whiteboard",
    caption:
      "An EcoRise presenter speaks to NVeco students beside the classroom whiteboard.",
    objectPosition: "center 38%",
  },
  greenDreamPresenter: {
    src: sitePhotoUsage.aboutNveco[5],
    alt: "An EcoRise presenter speaking in front of the Green Dream Challenge slide during the NVeco visit",
    caption:
      "An EcoRise presenter shares the Green Dream Challenge slide during the NVeco visit.",
    objectPosition: "center 36%",
  },
} as const;

const financeSummitPhotos = {
  summitRoom: {
    src: sitePhotoUsage.aboutFinanceSummit[0],
    alt: "EcoRise presenters speaking at the Neuqua Valley Finance Summit, with the Mission and Journey slide behind them and students seated in the audience",
    caption:
      "EcoRise presenters address the Neuqua Valley Finance Summit audience with the Mission & Journey slide.",
  },
  pitch: {
    src: sitePhotoUsage.aboutFinanceSummit[1],
    alt: "An EcoRise presenter giving the Finance Summit pitch beside a slide about the mission, impact, and volunteer opportunities",
    caption:
      "The Mission & Journey slide reports 200+ students reached across 35 local schools, $3000+ awarded across the summer, and Leadership Team and Volunteer opportunities.",
  },
  neuquaTeam: {
    src: sitePhotoUsage.aboutFinanceSummit[2],
    alt: "Two EcoRise presenters in suits standing in front of the Neuqua Valley crest",
    caption:
      "EcoRise presenters at Neuqua Valley High School after speaking at the Finance Summit.",
  },
} as const;

const missionShantiPhotos = {
  boothTeam: {
    src: sitePhotoUsage.aboutMissionShanti[0],
    alt: "EcoRise team members smiling beside the EcoRise banner at the Mission Shanti Passion Project Networking Fair",
    caption:
      "EcoRise team members at the booth during Mission Shanti's Passion Project Networking Fair.",
    objectPosition: "center 35%",
  },
  boothDemo: {
    src: sitePhotoUsage.aboutMissionShanti[1],
    alt: "EcoRise volunteer presenting the booth laptop and QR code at the Naperville Alive Center",
    caption:
      "An EcoRise volunteer presents the booth laptop and QR code at the Naperville Alive Center.",
    objectPosition: "center 40%",
  },
  boothConversation: {
    src: sitePhotoUsage.aboutMissionShanti[2],
    alt: "EcoRise volunteer speaking with a visitor at the Passion Project Networking Fair booth",
    caption:
      "An EcoRise volunteer speaks with a visitor who stopped by the Passion Project Networking Fair booth.",
    objectPosition: "center 35%",
  },
  youthConversation: {
    src: sitePhotoUsage.aboutMissionShanti[3],
    alt: "EcoRise volunteers talking with a student next to the EcoRise banner",
    caption:
      "EcoRise volunteers talk with a student beside the EcoRise banner at the fair.",
    objectPosition: "center 40%",
  },
  boothVisitors: {
    src: sitePhotoUsage.aboutMissionShanti[4],
    alt: "EcoRise volunteers standing beside the booth banner while visitors look at the table display",
    caption:
      "EcoRise volunteers stand beside the booth banner as visitors look at the table display.",
    objectPosition: "center center",
  },
  boothFlyer: {
    src: sitePhotoUsage.aboutMissionShanti[5],
    alt: "EcoRise flyer on the booth table with program photos and QR codes",
    caption:
      "An EcoRise flyer on the booth table, with program photos and QR codes for the website and socials.",
    objectPosition: "center center",
    objectFit: "contain",
  },
} as const;

// Recaps should be one cohesive 100–150 word summary of EcoRise's participation.
// Do not add slide-by-slide sections or transcribe presentation content.
export const events: EcoRiseEvent[] = [
  {
    slug: "waubonsie-environmental-society",
    title: "Waubonsie Environmental Society Talk",
    date: "Friday, December 11, 2026",
    location: "Waubonsie Valley High School",
    category: "Environmental Education",
    organizer: "Waubonsie Environmental Society",
    shortDescription:
      "EcoRise visited Waubonsie Valley High School to present to the Waubonsie Environmental Society, sharing our organization's mission and discussing opportunities for students to participate in environmental education and action.",
    recap: [
      "EcoRise visited Waubonsie Valley High School to present to the Waubonsie Environmental Society. We attended to introduce our organization to student members and to share how high school students can support environmental education and community action.",
      "Our presentation, Inspiring Youth. Building Sustainability., covered EcoRise's mission, our camp program, the Green Dream Challenge, and ways students can take part in the work. We also talked about outreach for student advocates, including connecting with people in person and through local gathering places rather than relying only on social media. The visit closed with an invitation for students to get involved by volunteering, completing our interest form, or speaking with our team that day.",
    ],
    presentation: {
      title: "Waubonsie Environmental Society presentation",
      src: "/presentations/waubonsie-environmental-society.pdf",
      openHref: "/presentations/waubonsie-environmental-society.pdf",
      openLabel: "Open full presentation",
    },
    coverImage: waubonsiePhotos.opening,
    additionalImages: [waubonsiePhotos.whoWeAre, waubonsiePhotos.thanks],
    attendance: 25,
  },
  {
    slug: "nv-finance-summit",
    title: "Neuqua Valley Finance Summit",
    date: "Sunday, November 8, 2026",
    location: "Neuqua Valley High School",
    category: "Environmental Education",
    organizer: "Neuqua Finance Club",
    shortDescription:
      "EcoRise was invited to speak at the Neuqua Valley Finance Summit. We shared our journey, results from past programs, and ways students can get involved.",
    recap: [
      "EcoRise was invited to speak at the Neuqua Valley Finance Summit. We attended to share our mission and journey with students at Neuqua Valley High School, along with results from past programs and ways they can get involved.",
      "The presentation introduced EcoRise as a student-led nonprofit focused on youth climate action and education. We outlined opportunities to join the Leadership Team or volunteer at events, workshops, and office hours, and we invited students to apply or join the team. We also shared how students can contact EcoRise after the summit. After the talk, we met peers who were looking to join EcoRise and student organizations interested in working together.",
    ],
    presentation: {
      title: "Neuqua Valley Finance Summit presentation",
      src: "/presentations/nv-finance-summit.pdf",
      openHref: "/presentations/nv-finance-summit.pdf",
      openLabel: "Open full presentation",
      slideCount: 1,
    },
    coverImage: financeSummitPhotos.summitRoom,
    additionalImages: [financeSummitPhotos.pitch, financeSummitPhotos.neuquaTeam],
    attendance: 50,
  },
  {
    slug: "nveco",
    title: "NVeco Talk",
    date: "Thursday, November 5, 2026",
    location: "Neuqua Valley High School",
    category: "Environmental Education",
    organizer: "NVeco",
    shortDescription:
      "EcoRise visited Neuqua Valley's Environmental Club, NVeco, to introduce our nonprofit and share Sustainability Camp and the Green Dream Challenge.",
    recap: [
      "EcoRise visited Neuqua Valley High School to speak with NVeco, the school's environmental club. We attended to introduce our nonprofit, share our programs, and talk with students about environmental impact and ways to get involved.",
      "Our presentation, Inspiring Youth. Building Sustainability., covered who we are, our camp program, the Green Dream Challenge, and opportunities for students to take part. We also led Environmental Taboo with the club, a classroom activity in which students described environmental terms without using a set of banned words. We recorded the presentation during the visit, and the conversation opened up future work with NVeco and Interact.",
    ],
    presentation: {
      title: "NVeco Talk presentation",
      src: "/presentations/nveco-talk.pdf",
      openHref: "/presentations/nveco-talk.pdf",
      openLabel: "Open full presentation",
    },
    recording: {
      href: "https://drive.google.com/file/d/10UP3A4enu9bxxZKHC57i13QryYdDmtuA/view?usp=sharing",
      label: "Watch the NVeco Presentation",
    },
    coverImage: nvecoPhotos.classroom,
    additionalImages: [
      nvecoPhotos.presenters,
      nvecoPhotos.taboo,
      nvecoPhotos.greenDream,
      nvecoPhotos.presenterClose,
      nvecoPhotos.greenDreamPresenter,
    ],
    attendance: 25,
  },
  {
    slug: "mission-shanti",
    title: "Mission Shanti Passion Project Networking Fair",
    date: "Sunday, September 20, 2026",
    location: "Naperville Alive Center",
    category: "Community Outreach",
    organizer: "Mission Shanti",
    shortDescription:
      "EcoRise was proud to participate in Mission Shanti's Passion Project Networking Fair at the Naperville Alive Center.",
    recap: [
      "EcoRise participated in Mission Shanti's Passion Project Networking Fair at the Naperville Alive Center. We attended to meet students and families and to share our work in environmental advocacy and sustainability education.",
      "At the fair, we hosted an interactive booth. Students and families connected with our team, took part in a quick activity, and learned how youth leaders are driving environmental advocacy and sustainability education across Naperville. Our volunteers spoke with visitors who stopped by, and the booth included our banner and a laptop with a QR code.",
      "Thank you to everyone who visited and to Mission Shanti for hosting the fair.",
    ],
    coverImage: missionShantiPhotos.boothTeam,
    additionalImages: [
      missionShantiPhotos.boothDemo,
      missionShantiPhotos.boothConversation,
      missionShantiPhotos.youthConversation,
      missionShantiPhotos.boothVisitors,
      missionShantiPhotos.boothFlyer,
    ],
    attendance: 20,
  },
  {
    slug: "stemshala",
    title: "STEMshala Talk",
    date: "Tuesday, July 21, 2026",
    location: "STEMshala Enrichment Center",
    category: "Environmental Education",
    shortDescription:
      "In the middle of our sustainability camp and before our Green Dream Challenge, EcoRise visited STEM Shala to introduce students to our mission, share the work we had done so far, and encourage them to participate in our upcoming programs.",
    recap: [
      "In the middle of our sustainability camp and before our Green Dream Challenge, EcoRise visited STEM Shala to introduce students to our mission, share the work we had done so far, and encourage them to participate in our upcoming programs.",
    ],
    coverImage: {
      src: "/images/events/stemshala/logo.png",
      alt: "STEMshala Enrichment Center logo",
      objectFit: "contain",
      frameClassName: "bg-white",
    },
    additionalImages: [
      {
        src: "/images/events/stemshala/sustainability-camp-flyer.jpg",
        alt: "EcoRise Sustainability Camp flyer for weekly sessions from June 13 to July 18 at the 95th Street Library",
        objectFit: "contain",
        frameClassName: "bg-white",
        aspectClassName: "aspect-[3/4]",
      },
      {
        src: "/images/events/stemshala/green-dream-flyer.png",
        alt: "Green Dream Challenge flyer for August 1, 2026 at Benedictine University",
        objectFit: "contain",
        frameClassName: "bg-white",
        aspectClassName: "aspect-[3/4]",
      },
    ],
    attendance: 20,
  },
];

export function getEventBySlug(slug: string) {
  return events.find((event) => event.slug === slug);
}

export function eventHasRecap(event: EcoRiseEvent) {
  return event.recap.length > 0;
}

export function eventPhotos(event: EcoRiseEvent) {
  return [event.coverImage, ...(event.additionalImages ?? [])];
}

export function eventGalleryPhotos(event: EcoRiseEvent) {
  return eventPhotos(event);
}
