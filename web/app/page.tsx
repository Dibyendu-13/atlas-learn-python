import Link from "next/link";
import { Continue } from "@/components/Home";
import Stepper from "@/components/Stepper";
import hero from "@/content/hero.json";
import { isReady, pages, phases, sectionOf } from "@/lib/content";
import type { Trace } from "@/lib/types";

export default function Home() {
  const lessons = pages.filter((page) => !page.endsWith("-quiz")).map((x) => x.toUpperCase());
  const titles = Object.fromEntries(
    lessons.map((id) => [id, sectionOf(id).lectures.find((x) => x.id === id)!.title]),
  );
  return (
    <>
      <section className="hero">
        <div>
          <h1>Learn Python one line at a time</h1>
          <p>
            Four lines of code. Will it print 120 or 150? Decide first, then step through it and
            watch where each name goes.
          </p>
          <Continue titles={titles} first={lessons[0]} />
        </div>
        <Stepper trace={hero as unknown as Trace} />
      </section>
      <section className="ways prose">
        <h2>You learn by running things</h2>
        <p>
          Every example in every lesson is a live program. Change it, run it, or slow it down and
          watch each value change. When you practice, the site runs your program against the
          tests and shows you exactly which line of output is different. Questions you miss come
          back in <Link href="/review/">Review</Link> until you get them right.
        </p>
        <p>
          You need a browser and nothing else. No installation, no account and no experience.
        </p>
      </section>
      <section className="route">
        <h2>From your first line to finished systems</h2>
        <ol>
          {phases.map((phase) => {
            const ready = phase.sections.flatMap((s) => s.lectures).filter((x) => isReady(x.id));
            return (
              <li key={phase.id} className={ready.length ? "open" : ""}>
                <h3>{phase.title}</h3>
                <p>{phase.goal}</p>
                <p className="hint">
                  {ready.length ? (
                    <Link href="/course/">{ready.length} lessons open now</Link>
                  ) : (
                    "Being written"
                  )}
                </p>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
