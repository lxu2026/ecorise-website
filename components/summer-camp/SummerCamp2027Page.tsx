import { Button } from "@/components/ui/Button";
import {
  camp2027Details,
  camp2027Expectations,
  camp2027GreenDream,
  camp2027Hero,
  camp2027Schedule,
  camp2027Waitlist,
} from "@/lib/camp-2027-data";
import {
  campHeroCopyClassName,
  campHeroPhotoClassName,
  campHeroSectionClassName,
  campHeroSplitClassName,
} from "@/lib/hero-collage-layout";
import Image from "next/image";

export function SummerCamp2027Page() {
  return (
    <>
      <section className={campHeroSectionClassName}>
        <div className={campHeroSplitClassName}>
          <div className={campHeroCopyClassName}>
            <p className="inline-flex w-fit rounded-full border border-[#c1eb84]/35 bg-white/5 px-4 py-2 text-sm font-semibold text-[#c1eb84]">
              {camp2027Hero.eyebrow}
            </p>
            <h1 className="mt-6 font-display text-5xl font-bold tracking-tight sm:text-6xl">
              {camp2027Hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">
              {camp2027Hero.descriptionLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href="#camp-details" variant="inverseOutline" size="lg">
                Learn More ↓
              </Button>
              <Button href={camp2027Hero.registerUrl} variant="accent" size="lg">
                {camp2027Hero.registerLabel}
              </Button>
            </div>
          </div>

          <div className={campHeroPhotoClassName}>
            <Image
              src={camp2027Hero.photo.src}
              alt={camp2027Hero.photo.alt}
              fill
              preload
              quality={92}
              className="object-cover object-[70%_12%] lg:object-[88%_28%]"
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>
        </div>
      </section>

      <section id="camp-details" className="scroll-mt-24 bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
            Camp Details
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {camp2027Details.map((detail) => (
              <li
                key={detail}
                className="rounded-2xl bg-slate-50 px-5 py-4 text-center text-lg font-semibold text-[#1b4332]"
              >
                {detail}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
            What to Expect
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {camp2027Expectations.map((item) => (
              <article key={item.title} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={item.photo.src}
                    alt={item.photo.alt}
                    fill
                    quality={92}
                    className="object-cover"
                    style={{ objectPosition: item.photo.objectPosition }}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-[#1b4332]">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
            {camp2027Schedule.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">{camp2027Schedule.body}</p>
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
              {camp2027GreenDream.heading}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">
              {camp2027GreenDream.body}
            </p>
            <div className="mt-8">
              <Button href={camp2027GreenDream.href} variant="outline" size="lg">
                {camp2027GreenDream.buttonLabel}
              </Button>
            </div>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl shadow-sm">
            <Image
              src={camp2027GreenDream.photo.src}
              alt={camp2027GreenDream.photo.alt}
              fill
              quality={92}
              className="object-cover"
              style={{ objectPosition: camp2027GreenDream.photo.objectPosition }}
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#4a7c44] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            {camp2027Waitlist.heading}
          </h2>
          <p className="mt-4 text-lg text-white/85">{camp2027Waitlist.body}</p>
          <div className="mt-8 flex justify-center">
            <Button href={camp2027Waitlist.href} variant="accent" size="lg">
              {camp2027Waitlist.buttonLabel}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
