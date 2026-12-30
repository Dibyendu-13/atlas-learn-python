import type { Metadata } from "next";
import Back from "@/components/Back";
import { CourseTop, SectionList } from "@/components/Home";
import { Outline } from "@/components/Lesson";
import { cardsFor, hours, minutesIn, openSections, phases } from "@/lib/content";

export const metadata: Metadata = {
  title: "Course",
  description: "Every section of the course, with the lessons that are open now.",
};

const name = (phase: (typeof phases)[number]) =>
  phase.id === "C" ? phase.title : `Phase ${phase.id}: ${phase.title}`;

export default function Course() {
  const all = phases.map((phase) => ({
    phase,
    open: phase.sections.map(cardsFor).filter((section) => section.lessons.length),
  }));
  const now = all.filter((x) => x.open.length);
  const waiting = (phase: (typeof phases)[number], open: { id: string }[]) =>
    phase.sections.filter((section) => !open.some((x) => x.id === section.id));
  return (
    <div className="course">
      <Outline sections={openSections()} here={null} />
      <div className="main">
      <div className="masthead">
        <div className="wrap">
          <Back href="/">Home</Back>
          <h1>Course</h1>
          <CourseTop lessons={now.flatMap((x) => x.open.flatMap((section) => section.lessons))} />
        </div>
      </div>
      <div className="wrap">
        {now.map(({ phase, open }) => (
          <section key={phase.id} className="phase">
            <h2>{name(phase)}</h2>
            <p>{phase.goal}</p>
            <SectionList sections={open} />
            <div className="coming">
              <h3>Next in this phase</h3>
              <ul>
                {waiting(phase, open).map((section) => (
                  <li key={section.id}>
                    {section.title}
                    <small>{section.lectures.length} lessons</small>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
        <section className="phase later" id="later">
          <h2>Later phases</h2>
          <p>These are planned in full and open as they are finished. Open one to see its sections.</p>
          {all
            .filter((x) => !x.open.length)
            .map(({ phase }) => (
              <details key={phase.id}>
                <summary>
                  <span>{name(phase)}</span>
                  <small>{hours(minutesIn(phase))}</small>
                </summary>
                <p>{phase.goal}</p>
                <ul>
                  {phase.sections.map((section) => (
                    <li key={section.id}>
                      {section.title}
                      <small>{section.lectures.length} lessons</small>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
        </section>
      </div>
      </div>
    </div>
  );
}
