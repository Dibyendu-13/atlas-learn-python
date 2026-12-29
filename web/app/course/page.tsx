import type { Metadata } from "next";
import { SectionList } from "@/components/Home";
import { hours, linksFor, minutesIn, phases } from "@/lib/content";

export const metadata: Metadata = {
  title: "Course",
  description: "Every section of the course, with the lessons that are open now.",
};

export default function Course() {
  return (
    <div className="page course">
      <h1>Course</h1>
      {phases.map((phase) => {
        const sections = phase.sections.map(linksFor);
        const open = sections.filter((section) => section.lessons.some((x) => x.ready));
        const later = sections.filter((section) => !open.includes(section));
        return (
          <section key={phase.id} className="phase">
            <h2>{phase.id === "C" ? phase.title : `Phase ${phase.id}: ${phase.title}`}</h2>
            <p>
              {phase.goal} The slides take about {hours(minutesIn(phase))}.
            </p>
            <SectionList sections={open} />
            {later.length > 0 && (
              <details>
                <summary>
                  {later.length === 1 ? "1 section" : `${later.length} sections`} being written
                </summary>
                <ul>
                  {later.map((section) => (
                    <li key={section.id}>
                      {section.title}: {section.lessons.length} lessons
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </section>
        );
      })}
    </div>
  );
}
