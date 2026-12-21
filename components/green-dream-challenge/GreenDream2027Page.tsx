import { Button } from "@/components/ui/Button";
import {
  greenDream2027Facts,
  greenDream2027Faqs,
  greenDream2027Hero,
  greenDream2027Past,
  greenDream2027Prizes,
  greenDream2027Steps,
  greenDream2027Tracks,
} from "@/lib/green-dream-2027-data";
import Image from "next/image";
import Link from "next/link";

export function GreenDream2027Page() {
  return (
    <>
      <section className="bg-gradient-to-br from-[#1b4332] via-[#2d5a3d] to-[#4a7c44] pb-16 pt-28 text-white lg:pb-20 lg:pt-36">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="inline-flex rounded-full border border-[#f2c029]/40 bg-white/5 px-4 py-2 text-sm font-semibold text-[#f2c029]">
              {greenDream2027Hero.eyebrow}
            </p>
            <h1 className="mt-6 font-display text-5xl font-bold tracking-tight sm:text-6xl">
              {greenDream2027Hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">
              {greenDream2027Hero.description}
            </p>
            <p className="mt-4 text-base text-white/80">{greenDream2027Hero.note}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href="#how-it-works" variant="inverseOutline" size="lg">
                How it works
              </Button>
              <Button href={greenDream2027Hero.signupUrl} variant="accent" size="lg">
                {greenDream2027Hero.signupLabel}
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src={greenDream2027Hero.photo.src}
              alt={greenDream2027Hero.photo.alt}
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-4 px-6 sm:grid-cols-2 lg:grid-cols-5 lg:px-8">
          {greenDream2027Facts.map((fact) => (
            <div key={fact.label} className="rounded-2xl bg-slate-50 px-5 py-4">
              <p className="text-sm font-medium text-slate-500">{fact.label}</p>
              <p className="mt-1 text-lg font-semibold text-[#1b4332]">{fact.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-24 bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
            How it works
          </h2>
          <p className="mt-4 max-w-3xl text-slate-600">
            Sign up, choose a track, get mentor feedback, and present your project.
          </p>
          <ol className="mt-10 grid gap-5 md:grid-cols-2">
            {greenDream2027Steps.map((step) => (
              <li key={step.step} className="rounded-2xl bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold text-[#4a7c44]">Step {step.step}</p>
                <h3 className="mt-2 text-xl font-semibold text-[#1b4332]">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
            Two tracks
          </h2>
          <p className="mt-4 max-w-3xl text-slate-600">
            Students choose Advocacy or Innovation and build a project that makes their community more sustainable.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {greenDream2027Tracks.map((track) => (
              <article key={track.id} className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-2xl font-bold text-[#1b4332]">{track.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{track.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
            $750 in prize money in 2026
          </h2>
          <p className="mt-4 max-w-3xl text-slate-600">
            In 2026 the top five teams shared $750.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-5">
            {greenDream2027Prizes.places.map((prize) => (
              <div key={prize.place} className="rounded-2xl bg-white px-4 py-5 text-center shadow-sm">
                <p className="text-sm font-medium text-slate-500">{prize.label}</p>
                <p className="mt-2 text-2xl font-bold text-[#1b4332]">{prize.amount}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
            Past competitions
          </h2>
          <p className="mt-4 text-slate-600">Winners, judges, and photos from 2026.</p>
          <Link
            href={greenDream2027Past.href}
            className="mt-8 grid overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
          >
            <div className="relative min-h-56">
              <Image
                src={greenDream2027Past.photo.src}
                alt={greenDream2027Past.photo.alt}
                fill
                className="object-cover"
                sizes="(min-width: 768px) 40vw, 100vw"
              />
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-sm font-semibold text-[#4a7c44]">{greenDream2027Past.year}</p>
              <h3 className="mt-2 text-2xl font-bold text-[#1b4332]">{greenDream2027Past.title}</h3>
              <p className="mt-3 text-slate-600">{greenDream2027Past.detail}</p>
              <p className="mt-3 text-slate-600">Winner: {greenDream2027Past.winner}</p>
            </div>
          </Link>
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
              Questions about Green Dream Challenge
            </h2>
            <Link
              href="/office-hours-faqs#faqs"
              className="text-sm font-semibold text-[#1b4332] hover:text-[#4a7c44]"
            >
              All FAQs
            </Link>
          </div>
          <div className="mt-8 space-y-4">
            {greenDream2027Faqs.map((faq) => (
              <article key={faq.question} className="rounded-2xl bg-white p-5 shadow-sm">
                <h3 className="font-semibold text-[#1b4332]">{faq.question}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#4a7c44] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Want to compete?
          </h2>
          <p className="mt-4 text-white/80">
            Start at Sustainability Camp, or come with a project you are already building. Email us if you have questions.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href={greenDream2027Hero.signupUrl} variant="accent" size="lg">
              {greenDream2027Hero.signupLabel}
            </Button>
            <Button href="mailto:ecorisenfp@gmail.com" variant="inverseOutline" size="lg">
              Email us about Green Dream
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
