import { sitePhotoUsage } from "@/lib/site-photos";

export type AboutTeamPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const aboutTeamGalleryContent = {
  title: "EcoRise in Photos",
} as const;

export const aboutTeamFeaturedPhoto: AboutTeamPhoto = {
  src: sitePhotoUsage.aboutTeamGallery.featured,
  alt: "EcoRise group holding decorated tote bags in front of U.S. and Illinois flags",
  width: 2352,
  height: 1568,
};

export const aboutTeamGalleryPhotos: AboutTeamPhoto[] = [
  {
    src: sitePhotoUsage.aboutTeamGallery.gallery[0],
    alt: "A large EcoRise group posing in front of a Let's Wrap Up, Group photo slide",
    width: 1024,
    height: 768,
  },
  {
    src: sitePhotoUsage.aboutTeamGallery.gallery[1],
    alt: "EcoRise team members standing outdoors, some holding EcoRise flyers",
    width: 2352,
    height: 1568,
  },
  {
    src: sitePhotoUsage.aboutTeamGallery.gallery[2],
    alt: "Students and EcoRise team members gathered around tables during an activity",
    width: 2352,
    height: 1568,
  },
  {
    src: sitePhotoUsage.aboutTeamGallery.gallery[3],
    alt: "An EcoRise team member speaking with a small group of students",
    width: 1024,
    height: 682,
  },
  {
    src: sitePhotoUsage.aboutTeamGallery.gallery[4],
    alt: "Students smiling while holding a decorated tote bag",
    width: 2352,
    height: 1568,
  },
  {
    src: sitePhotoUsage.aboutTeamGallery.gallery[5],
    alt: "Students sitting at a classroom table with art supplies and a Save the Planet sign",
    width: 2352,
    height: 1568,
  },
];

export const aboutVolunteerContent = {
  title: "Volunteer with EcoRise",
  description:
    "Interested in volunteering with EcoRise? Complete our interest form to get involved.",
  buttonLabel: "Volunteer Interest Form",
  formUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSer4TwgyJFJCz0Rexm6O1Yd-MgLFbeji8DuLEtHL1UU3qx2nA/viewform?usp=publish-editor",
} as const;
