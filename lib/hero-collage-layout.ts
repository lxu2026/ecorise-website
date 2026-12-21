/** Shared 3-photo hero collage frame layout (Green Dream & Sustainability Camp). */
export const threePhotoHeroCollageFrames = [
  {
    className: "left-0 top-0 z-30 h-[48%] w-[62%]",
    objectPosition: "center 40%",
    rotate: -3.5,
  },
  {
    className: "right-0 top-[2%] z-20 h-[36%] w-[48%]",
    objectPosition: "center 35%",
    rotate: 4,
  },
  {
    className: "bottom-[5%] left-[14%] z-10 h-[44%] w-[58%]",
    objectPosition: "center 35%",
    rotate: -1.5,
  },
] as const;

export const heroCollageWrapperClassName =
  "flex justify-center lg:justify-end lg:pl-4";

export const heroCollageInnerClassName =
  "w-full max-w-md lg:max-w-[32rem] xl:max-w-[36rem]";

export const heroCollageGridClassName =
  "grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 xl:gap-16";

/** Shared green hero band for About Camp, Camp 2027, and Camp 2026. */
export const campHeroSectionClassName =
  "relative flex min-h-[1408px] flex-col overflow-hidden bg-gradient-to-br from-[#1b4332] via-[#2d5a3d] to-[#4a7c44] pb-16 pt-28 text-white sm:min-h-[1290px] lg:min-h-[896px] lg:pb-20 lg:pt-36 xl:min-h-[760px]";

export const campHeroSplitClassName =
  "mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-6 lg:grid lg:grid-cols-2 lg:items-stretch lg:gap-14 lg:px-8";

export const campHeroCopyClassName = "lg:flex lg:flex-col lg:justify-center";

export const campHeroPhotoClassName =
  "relative min-h-[18rem] w-full flex-1 overflow-hidden rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.28)] lg:min-h-[22rem]";

/** Shared hero top spacing for About Green Dream, Green Dream 2027, and Green Dream 2026. */
export const greenDreamHeroHeightClassName =
  "pt-28 lg:pt-36";