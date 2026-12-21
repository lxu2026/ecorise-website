import { Button } from "@/components/ui/Button";
import {
  greenDream2027Awards,
  greenDream2027Categories,
  greenDream2027EventDetails,
  greenDream2027Expect,
  greenDream2027PageFacts,
  greenDream2027PageHero,
  greenDream2027Prepare,
  greenDream2027Register,
} from "@/lib/green-dream-2027-page-data";
import {
  campHeroCopyClassName,
  greenDreamHeroHeightClassName,
} from "@/lib/hero-collage-layout";
import Image from "next/image";
import Link from "next/link";

export function GreenDream2027UpcomingPage() {
  return (
    <>
      <section className={`${greenDreamHeroHeightClassName} flex min-h-svh flex-col bg-gradient-to-br from-[#1b4332] via-[#2d5a3d] to-[#4a7c44] pb-16 text-white lg:pb-20`}>
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-6 lg:grid lg:grid-cols-2 lg:items-stretch lg:gap-14 lg:px-8">
          <div className={campHeroCopyClassName}>
            <p className="inline-flex w-fit rounded-full border border-[#f2c029]/40 bg-white/5 px-4 py-2 text-sm font-semibold text-[#f2c029]">
              {greenDream2027PageHero.eyebrow}
            </p>
            <h1 className="mt-6 font-display text-5xl font-bold tracking-tight sm:text-6xl">
              {greenDream2027PageHero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">
              {greenDream2027PageHero.description}
            </p>
            <p className="mt-4 text-base text-white/80">
              It is free to enter, and students do not have to attend Sustainability Camp to compete.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href="#details" variant="inverseOutline" size="lg">
                Dates and eligibility ↓
              </Button>
              <Button href={greenDream2027PageHero.signupUrl} variant="accent" size="lg">
                {greenDream2027PageHero.signupLabel}
              </Button>
            </div>
            <p className="mt-5 text-sm text-white/75">
              Dates for Green Dream Challenge 2027 have not been announced yet.
            </p>
          </div>

          <div className="relative min-h-[18rem] w-full flex-1 overflow-hidden rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.28)] lg:h-full lg:min-h-[22rem]">
            <Image
              src={greenDream2027PageHero.photo.src}
              alt={greenDream2027PageHero.photo.alt}
              fill
              preload
              quality={92}
              className="object-cover"
              style={{ objectPosition: greenDream2027PageHero.photo.objectPosition }}
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-4 px-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {greenDream2027PageFacts.map((fact) => (
            <div key={fact.label} className="rounded-2xl bg-slate-50 px-5 py-4">
              <p className="text-sm font-medium text-slate-500">{fact.label}</p>
              <p className="mt-1 text-lg font-semibold text-[#1b4332]">{fact.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-[#1b4332] sm:text-4xl lg:text-5xl">
              {greenDream2027Categories.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {greenDream2027Categories.intro}
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {greenDream2027Categories.paths.map((path) => (
              <article
                key={path.id}
                className={`overflow-hidden rounded-2xl border-2 bg-white shadow-sm ${path.accentClass}`}
              >
                <div className="relative aspect-[3/2]">
                  <Image
                    src={path.photo.src}
                    alt={path.photo.alt}
                    fill
                    quality={92}
                    className="object-cover"
                    style={{ objectPosition: path.photo.objectPosition }}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-sm text-slate-500">{path.photo.caption}</p>
                  <h3
                    className={`mt-3 text-2xl font-bold uppercase tracking-[0.12em] sm:text-3xl ${path.titleClass}`}
                  >
                    {path.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-slate-700">
                    {path.description}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {path.examples.map((example) => (
                      <li key={example} className="flex gap-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#f2c029]" aria-hidden="true" />
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>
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
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
              {greenDream2027Expect.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {greenDream2027Expect.intro}
            </p>
            <ol className="mt-8 space-y-4">
              {greenDream2027Expect.steps.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f2c029] text-sm font-bold text-[#1b4332]">
                    {index + 1}
                  </span>
                  <p className="pt-1.5 text-base leading-relaxed text-slate-700">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          <figure>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-[0_16px_48px_rgba(27,67,50,0.16)]">
              <Image
                src={greenDream2027Expect.photo.src}
                alt={greenDream2027Expect.photo.alt}
                fill
                quality={92}
                className="object-cover"
                style={{ objectPosition: greenDream2027Expect.photo.objectPosition }}
                sizes="(max-width: 1024px) 100vw, 560px"
              />
            </div>
            <figcaption className="mt-3 text-sm text-slate-500">
              {greenDream2027Expect.photo.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="details" className="scroll-mt-24 bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
            {greenDream2027EventDetails.heading}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {greenDream2027EventDetails.note}
          </p>
          <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {greenDream2027EventDetails.items.map((item) => (
              <div key={item.label} className="rounded-2xl bg-white px-5 py-5 shadow-sm">
                <dt className="text-sm font-medium text-slate-500">{item.label}</dt>
                <dd className="mt-1 text-lg font-semibold text-[#1b4332]">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-[#c1eb84]/35 py-12 lg:py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
              {greenDream2027Prepare.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
              {greenDream2027Prepare.description}
            </p>
          </div>
          <Button href={greenDream2027Prepare.buttonHref} variant="outline" size="lg" className="w-fit shrink-0">
            {greenDream2027Prepare.buttonLabel}
          </Button>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <figure className="order-2 lg:order-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_16px_48px_rgba(27,67,50,0.16)]">
              <Image
                src={greenDream2027Awards.photo.src}
                alt={greenDream2027Awards.photo.alt}
                fill
                quality={92}
                className="object-cover"
                style={{ objectPosition: greenDream2027Awards.photo.objectPosition }}
                sizes="(max-width: 1024px) 100vw, 560px"
              />
            </div>
            <figcaption className="mt-3 text-sm text-slate-500">
              {greenDream2027Awards.photo.caption}
            </figcaption>
          </figure>

          <div className="order-1 lg:order-2">
            <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
              {greenDream2027Awards.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {greenDream2027Awards.body}
            </p>
            <div className="mt-8 space-y-4">
              {greenDream2027Awards.items.map((item) => (
                <div key={item.title} className="rounded-2xl bg-[#f2c029]/20 px-5 py-4">
                  <h3 className="text-lg font-bold text-[#1b4332]">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700 sm:text-base">{item.body}</p>
                </div>
              ))}
            </div>
            <Link
              href={greenDream2027Awards.resultsHref}
              className="mt-6 inline-flex text-sm font-semibold text-[#1b4332] hover:text-[#4a7c44]"
            >
              {greenDream2027Awards.resultsLabel} →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#4a7c44] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            {greenDream2027Register.heading}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/85">
            {greenDream2027Register.description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href={greenDream2027PageHero.signupUrl} variant="accent" size="lg">
              {greenDream2027PageHero.signupLabel}
            </Button>
            <Button href={greenDream2027Register.aboutHref} variant="inverseOutline" size="lg">
              {greenDream2027Register.aboutLabel}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
