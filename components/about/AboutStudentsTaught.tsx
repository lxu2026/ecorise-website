import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { studentsTaughtBreakdown } from "@/lib/about-impact-data";

export function AboutStudentsTaught() {
  return (
    <section id="students-taught" className="scroll-mt-24 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <AnimateOnScroll className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold text-[#1b4332] sm:text-4xl">
            {studentsTaughtBreakdown.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {studentsTaughtBreakdown.description}
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll className="mt-10 overflow-hidden rounded-2xl bg-white shadow-[0_8px_40px_rgba(27,67,50,0.08)] ring-1 ring-slate-100">
          <table className="w-full text-left">
            <thead className="bg-[#f8faf8] text-sm font-semibold text-[#1b4332]">
              <tr>
                <th className="px-5 py-4 sm:px-6">Program</th>
                <th className="px-5 py-4 text-right sm:px-6">Students</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-600 sm:text-base">
              {studentsTaughtBreakdown.rows.map((row) => (
                <tr key={row.program}>
                  <td className="px-5 py-4 sm:px-6">{row.program}</td>
                  <td className="px-5 py-4 text-right font-semibold text-[#1b4332] sm:px-6">
                    {row.students}
                  </td>
                </tr>
              ))}
              <tr className="bg-[#f8faf8]">
                <td className="px-5 py-4 font-semibold text-[#1b4332] sm:px-6">
                  {studentsTaughtBreakdown.totalLabel}
                </td>
                <td className="px-5 py-4 text-right font-bold text-[#1b4332] sm:px-6">
                  {studentsTaughtBreakdown.total}
                </td>
              </tr>
            </tbody>
          </table>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
