import { Button } from "@/components/ui/Button";
import {
  campAboutClosing,
  campAboutDetails,
  campAboutDetailsPhoto,
  campAboutFacts,
  campAboutHero,
  campAboutPastCamp,
  campAboutSpeakers,
  campAboutSpeakersIntro,
  campAboutWeeklyTopicPhotos,
  campAboutWeeklyTopics,
} from "@/lib/camp-about-data";
import {
  campHeroCopyClassName,
  campHeroPhotoClassName,
  campHeroSectionClassName,
  campHeroSplitClassName,
} from "@/lib/hero-collage-layout";
import Image from "next/image";
import Link from "next/link";

export function CampAboutPage() {
  return (
    <>
      <section className={campHeroSectionClassName}>
        <div className={campHeroSplitClassName}>
          <div className={campHeroCopyClassName}>
            <h1 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
              {campAboutHero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">
              {campAboutHero.description}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href="#camp-overview" variant="inverseOutline" size="lg">
                Learn More ↓
              </Button>
              <Button href="/sustainability-camp/2027" variant="accent" size="lg">
                Explore Camp 2027 →
              </Button>
            </div>
          </div>

          <div className={campHeroPhotoClassName}>
            <Image
              src={campAboutHero.photo.src}
              alt={campAboutHero.photo.alt}
              fill
              preload
              quality={92}
              className="object-cover"
              style={{ objectPosition: "center 42%" }}
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>
        </div>
      </section>

      <section id="camp-overview" className="scroll-mt-24 bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-4 px-6 sm:grid-cols-2 lg:grid-cols-5 lg:px-8">
          {campAboutFacts.map((fact) => (
            <div key={fact.label} className="rounded-2xl bg-slate-50 px-5 py-4">
              <p className="text-sm font-medium text-slate-500">{fact.label}</p>
              <p className="mt-1 text-lg font-semibold text-[#1b4332]">{fact.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
            Program Details
          </h2>
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-sm lg:aspect-[5/4]">
              <Image
                src={campAboutDetailsPhoto.src}
                alt={campAboutDetailsPhoto.alt}
                fill
                quality={92}
                className="object-cover"
                style={{ objectPosition: "center 45%" }}
                sizes="(max-width: 1024px) 100vw, 520px"
              />
            </div>
            <dl className="grid gap-7">
              {campAboutDetails.map((item) => (
                <div key={item.title}>
                  <dt className="text-lg font-semibold text-[#1b4332]">{item.title}</dt>
                  <dd className="mt-2 leading-relaxed text-slate-600">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="/sustainability-camp/2027" variant="accent" size="lg">
              Camp 2027
            </Button>
            <Button href="mailto:ecorisenfp@gmail.com" variant="outline" size="lg">
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
            Weekly Topics
          </h2>
          <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-x-10 lg:gap-y-6">
            <div>
              <p className="text-slate-600">
                Students meet once a week for five weeks, with each session focused on a different sustainability topic. Here's what we covered in 2026. The 2027 schedule will be posted once it's finalized.
              </p>
              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
                <table className="w-full text-left">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="w-28 whitespace-nowrap px-5 py-4 text-sm font-semibold text-slate-500">Week</th>
                      <th className="px-5 py-4 text-sm font-semibold text-slate-500">Topic</th>
                    </tr>
                  </thead>
                  <tbody>
                    {campAboutWeeklyTopics.map((item) => (
                      <tr key={item.week} className="border-t border-slate-200">
                        <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#4a7c44]">{item.week}</td>
                        <td className="px-5 py-4 text-[#1b4332]">{item.topic}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:grid-cols-1">
              {campAboutWeeklyTopicPhotos.map((photo) => (
                <div key={photo.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-sm">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    quality={92}
                    className="object-cover"
                    style={{ objectPosition: photo.objectPosition }}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                  />
                </div>
              ))}
            </div>
            <div className="lg:col-start-1">
              <Button href="/sustainability-camp/2026" variant="accent" size="lg">
                Explore Camp 2026
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
              Guest Speakers
            </h2>
            <p className="max-w-xl text-slate-600 lg:text-right">
              {campAboutSpeakersIntro}
            </p>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-6">
            {campAboutSpeakers.map((speaker) => (
              <article
                key={speaker.name}
                className="w-full rounded-2xl bg-white px-5 py-6 text-center shadow-sm sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              >
                <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full bg-slate-100">
                  <Image
                    src={speaker.photo}
                    alt={speaker.name}
                    fill
                    quality={92}
                    className="object-cover object-center"
                    sizes="112px"
                  />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#1b4332]">{speaker.name}</h3>
                <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                  {speaker.title}
                </p>
                <p className="mt-3 text-sm font-semibold text-[#4a7c44]">{speaker.session}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
            {campAboutPastCamp.heading}
          </h2>
          <p className="mt-4 max-w-3xl text-slate-600">{campAboutPastCamp.intro}</p>
          <Link
            href={campAboutPastCamp.href}
            className="mt-8 grid overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition-shadow hover:shadow-md lg:grid-cols-2"
          >
            <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px]">
              <Image
                src={campAboutPastCamp.photo.src}
                alt={campAboutPastCamp.photo.alt}
                fill
                quality={92}
                className="object-cover"
                style={{ objectPosition: "center 72%" }}
                sizes="(max-width: 1024px) 100vw, 640px"
              />
            </div>
            <div className="flex flex-col justify-center px-6 py-8 sm:px-8 lg:px-10">
              <h3 className="font-display text-2xl font-bold text-[#1b4332] sm:text-3xl">
                {campAboutPastCamp.title}
              </h3>
              <p className="mt-4 text-slate-600">{campAboutPastCamp.description}</p>
              <ul className="mt-6 space-y-2">
                {campAboutPastCamp.stats.map((stat) => (
                  <li key={stat} className="font-semibold text-[#4a7c44]">
                    {stat}
                  </li>
                ))}
              </ul>
            </div>
          </Link>
        </div>
      </section>

      <section className="bg-[#4a7c44] py-16 text-white lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              {campAboutClosing.heading}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/85">
              {campAboutClosing.body}
            </p>
            <div className="mt-8">
              <Button href={campAboutClosing.buttonHref} variant="accent" size="lg">
                {campAboutClosing.buttonLabel}
              </Button>
            </div>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
            <Image
              src={campAboutClosing.photo.src}
              alt={campAboutClosing.photo.alt}
              fill
              quality={92}
              className="object-cover"
              style={{ objectPosition: "center 42%" }}
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>
        </div>
      </section>
    </>
  );
}
