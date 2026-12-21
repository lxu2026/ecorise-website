import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { schoolsServedContent } from "@/lib/about-impact-data";

export function AboutSchoolsServed() {
  return (
    <section id="schools" className="scroll-mt-24 bg-[#fafaf8] py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <AnimateOnScroll className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
            {schoolsServedContent.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {schoolsServedContent.description}
          </p>
        </AnimateOnScroll>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {schoolsServedContent.groups.map((group, index) => (
            <AnimateOnScroll key={group.heading} delay={index * 0.05}>
              <article className="h-full rounded-2xl bg-white p-6 shadow-[0_8px_40px_rgba(27,67,50,0.06)] ring-1 ring-slate-100 sm:p-7">
                <h3 className="text-lg font-bold text-[#1b4332]">{group.heading}</h3>
                <ul className="mt-4 columns-1 gap-x-8 text-sm leading-7 text-slate-600 sm:columns-2 sm:text-[0.9375rem]">
                  {group.schools.map((school) => (
                    <li key={school} className="break-inside-avoid">
                      {school}
                    </li>
                  ))}
                </ul>
              </article>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
