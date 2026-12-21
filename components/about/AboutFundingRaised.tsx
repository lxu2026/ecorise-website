import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { fundingRaisedContent } from "@/lib/about-impact-data";
import Link from "next/link";

export function AboutFundingRaised() {
  return (
    <section id="funding" className="scroll-mt-24 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <AnimateOnScroll className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
            {fundingRaisedContent.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {fundingRaisedContent.description}
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll className="mt-10 rounded-2xl bg-white px-6 py-10 text-center shadow-[0_8px_40px_rgba(27,67,50,0.08)] ring-1 ring-slate-100 sm:px-10">
          <p className="text-sm font-semibold text-slate-600 sm:text-base">
            {fundingRaisedContent.totalLabel}
          </p>
          <p className="mt-3 font-display text-4xl font-bold tracking-tight text-[#1b4332] sm:text-5xl">
            {fundingRaisedContent.total}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {fundingRaisedContent.breakdown.map((item) => (
              <article
                key={item.label}
                className="rounded-2xl bg-[#f8faf8] px-5 py-6 ring-1 ring-slate-100"
              >
                <p className="text-sm font-semibold text-[#ca8a04] sm:text-base">{item.label}</p>
                <p className="mt-2 font-display text-3xl font-bold text-[#1b4332]">{item.value}</p>
              </article>
            ))}
          </div>

          <Link
            href={fundingRaisedContent.partnersHref}
            className="mt-8 inline-flex text-sm font-semibold text-[#315630] underline-offset-4 transition-colors hover:text-ecorise-600 hover:underline"
          >
            {fundingRaisedContent.partnersLabel}
          </Link>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
