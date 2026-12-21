import { Button } from "@/components/ui/Button";
import {
  greenDreamAboutAwards,
  greenDreamAboutCategories,
  greenDreamAboutClosing,
  greenDreamAboutFormat,
  greenDreamAboutHero,
  greenDreamAboutJudges,
  greenDreamAboutJudgesIntro,
  greenDreamAboutJudging,
  greenDreamAboutOverview,
  greenDreamAboutPast,
  greenDreamAboutSteps,
} from "@/lib/green-dream-about-data";
import {
  campHeroCopyClassName,
  greenDreamHeroHeightClassName,
} from "@/lib/hero-collage-layout";
import Image from "next/image";
import Link from "next/link";

function ClockIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={`${className} shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2m6-2a8 8 0 11-16 0 8 8 0 0116 0z" />
    </svg>
  );
}

function PeopleIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={`${className} shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17 20v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M9 10a4 4 0 100-8 4 4 0 000 8zm12 10v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
      />
    </svg>
  );
}

function AwardIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg className={`${className} shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
      />
    </svg>
  );
}

export function GreenDreamAboutPage() {
  return (
    <>
      <section className={`${greenDreamHeroHeightClassName} flex min-h-svh flex-col bg-gradient-to-br from-[#1b4332] via-[#2d5a3d] to-[#4a7c44] pb-16 text-white lg:pb-20`}>
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-6 lg:grid lg:grid-cols-2 lg:items-stretch lg:gap-14 lg:px-8">
          <div className={campHeroCopyClassName}>
            <h1 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
              {greenDreamAboutHero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">
              {greenDreamAboutHero.description}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href={greenDreamAboutHero.buttonHref} variant="inverseOutline" size="lg">
                {greenDreamAboutHero.buttonLabel}
              </Button>
              <Button href={greenDreamAboutHero.secondaryButtonHref} variant="accent" size="lg">
                {greenDreamAboutHero.secondaryButtonLabel}
              </Button>
            </div>
          </div>

          <div className="relative min-h-[18rem] w-full flex-1 overflow-hidden rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.28)] lg:h-full lg:min-h-[22rem]">
            <Image
              src={greenDreamAboutHero.photo.src}
              alt={greenDreamAboutHero.photo.alt}
              fill
              preload
              quality={92}
              className="object-cover"
              style={{ objectPosition: greenDreamAboutHero.photo.objectPosition }}
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <span className="inline-flex rounded-full bg-[#f2c029]/25 px-4 py-1.5 text-sm font-semibold text-[#1b4332]">
            {greenDreamAboutOverview.eyebrow}
          </span>
          <h2 className="mt-5 text-3xl font-bold text-[#1b4332] sm:text-4xl lg:text-5xl">
            {greenDreamAboutOverview.titlePrefix}{" "}
            <span className="text-[#ca8a04]">{greenDreamAboutOverview.titleAccent}</span>
            {greenDreamAboutOverview.titleSuffix}
          </h2>
          <h3 className="mt-8 text-xl font-bold text-[#1b4332] sm:text-2xl">
            {greenDreamAboutOverview.cardHeading}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {greenDreamAboutOverview.body}
          </p>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-24 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
            How It Works
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {greenDreamAboutSteps.map((step) => (
              <article key={step.title} className="overflow-hidden rounded-2xl bg-slate-50">
                <div className="relative aspect-[3/2]">
                  <Image
                    src={step.photo.src}
                    alt={step.photo.alt}
                    fill
                    quality={92}
                    className="object-cover"
                    style={{ objectPosition: step.photo.objectPosition }}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-[#1b4332]">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{step.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-[#1b4332] sm:text-4xl lg:text-5xl">
              {greenDreamAboutCategories.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {greenDreamAboutCategories.intro}
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {greenDreamAboutCategories.paths.map((path) => (
              <div
                key={path.id}
                className={`rounded-2xl border-2 p-8 shadow-sm ${path.accentClass}`}
              >
                <h3
                  className={`text-2xl font-bold uppercase tracking-[0.12em] sm:text-3xl ${path.titleClass}`}
                >
                  {path.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-slate-700">
                  {path.description}
                </p>
                <p className="mt-6 text-sm font-semibold text-[#1b4332]">Judged on:</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {path.judgingCriteria.map((criterion) => (
                    <li
                      key={criterion}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${path.badgeClass}`}
                    >
                      {criterion}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-white via-[#f7faf5] to-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-[#1b4332] sm:text-4xl lg:text-5xl">
              {greenDreamAboutFormat.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {greenDreamAboutFormat.intro}
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
            {greenDreamAboutFormat.cards.map((card) => (
              <article
                key={card.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_12px_40px_rgba(27,67,50,0.08)] sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f2c029] text-[#1b4332]">
                    {card.icon === "clock" ? <ClockIcon /> : <PeopleIcon />}
                  </span>
                  <h3 className="pt-2 text-xl font-bold text-[#1b4332] sm:text-2xl">{card.title}</h3>
                </div>
                <ul className="mt-6 space-y-3">
                  {card.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#f2c029]" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fafaf8] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-[#1b4332] sm:text-4xl lg:text-5xl">
              {greenDreamAboutJudging.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {greenDreamAboutJudging.intro}
            </p>
          </div>

          <div className="relative mx-auto mt-10 aspect-[3/2] max-w-5xl overflow-hidden rounded-3xl shadow-[0_20px_50px_rgba(27,67,50,0.18)] sm:mt-12">
            <Image
              src={greenDreamAboutJudging.photo.src}
              alt={greenDreamAboutJudging.photo.alt}
              fill
              quality={92}
              className="object-cover"
              style={{ objectPosition: greenDreamAboutJudging.photo.objectPosition }}
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2">
            {greenDreamAboutJudging.groups.map((group) => (
              <article
                key={group.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_12px_40px_rgba(27,67,50,0.08)] sm:p-8"
              >
                <h3 className="text-xl font-bold text-[#1b4332] sm:text-2xl">{group.heading}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{group.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
              Judges
            </h2>
            <p className="max-w-xl text-slate-600 lg:text-right">
              {greenDreamAboutJudgesIntro}
            </p>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-6">
            {greenDreamAboutJudges.map((judge) => (
              <article
                key={judge.name}
                className="w-full rounded-2xl bg-white px-5 py-6 text-center shadow-sm sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              >
                <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full bg-slate-100">
                  <Image
                    src={judge.photo}
                    alt={judge.name}
                    fill
                    quality={92}
                    className="object-cover object-center"
                    sizes="112px"
                  />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#1b4332]">{judge.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{judge.title}</p>
                <p className="mt-3 text-sm font-semibold text-[#4a7c44]">{judge.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-white via-[#f7faf5] to-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-[#f2c029] px-5 py-8 shadow-[0_16px_48px_rgba(242,192,41,0.35)] sm:px-8 sm:py-10 lg:px-10">
            <h2 className="text-center text-2xl font-bold text-[#1b4332] sm:text-3xl">
              {greenDreamAboutAwards.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-[#1b4332]/80 sm:text-base">
              {greenDreamAboutAwards.intro}
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2 sm:gap-4">
              {greenDreamAboutAwards.items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col items-center rounded-2xl bg-[#e5b025] px-5 py-6 text-center text-[#1b4332] sm:px-6 sm:py-7"
                >
                  <AwardIcon />
                  <h3 className="mt-3 text-lg font-bold sm:text-xl">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed sm:text-base">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#fafaf8] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
            {greenDreamAboutPast.heading}
          </h2>
          <Link
            href={greenDreamAboutPast.href}
            className="mt-8 grid overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition-shadow hover:shadow-md lg:grid-cols-2"
          >
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[360px]">
              <Image
                src={greenDreamAboutPast.photo.src}
                alt={greenDreamAboutPast.photo.alt}
                fill
                quality={92}
                className="object-cover"
                style={{ objectPosition: greenDreamAboutPast.photo.objectPosition }}
                sizes="(max-width: 1024px) 100vw, 640px"
              />
            </div>
            <div className="flex flex-col justify-center px-6 py-8 sm:px-8 lg:px-10">
              <h3 className="font-display text-2xl font-bold text-[#1b4332] sm:text-3xl">
                {greenDreamAboutPast.title}
              </h3>
              <p className="mt-4 text-slate-600">{greenDreamAboutPast.description}</p>
              <p className="mt-6 font-semibold text-[#4a7c44]">{greenDreamAboutPast.linkLabel} →</p>
            </div>
          </Link>
        </div>
      </section>

      <section className="bg-[#4a7c44] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            {greenDreamAboutClosing.heading}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/85">{greenDreamAboutClosing.body}</p>
          <div className="mt-8 flex justify-center">
            <Button href={greenDreamAboutClosing.buttonHref} variant="accent" size="lg">
              {greenDreamAboutClosing.buttonLabel}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
